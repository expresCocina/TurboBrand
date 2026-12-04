'use client';

/**
 * Fondo con profundidad. No pinta nada: da vida al HTML que ya viene del servidor.
 *
 *  - Una foto por bloque de la página; se funden entre sí al hacer scroll.
 *  - Cada foto tiene un mapa de profundidad: con WebGL, lo cercano y lo lejano se mueven a
 *    distinta velocidad con el mouse y el scroll. Sin WebGL quedan las fotos planas.
 *  - La imagen solo se mueve cuando la persona mueve el mouse o hace scroll; quieta, no se redibuja.
 *  - En la página de Turbi, además, marca cada sección al llegar a ella para su entrada.
 *
 * Trabaja sobre el DOM a propósito: es animación por cuadro y no debe provocar renders de React.
 */
import { useEffect } from 'react';

type Kind = 'std' | 'center';
/* Sombra de lectura de cada foto: velo parejo (secciones a todo el ancho), la del hero del sitio
   (oscuro a la izquierda) o la de la portada de Turbi. */
type Scrim = 'veil' | 'hero' | 'deep' | 'none';
const SCRIMS = ['veil', 'hero', 'deep'] as const;
type Shot = {
  el: HTMLElement; src: string; depth: string; kind: Kind; scrim: Scrim; pos: [number, number]; delay: number;
  iw: number; ih: number; tex: WebGLTexture | null; dtex: WebGLTexture | null;
  asked: boolean; o: number; t: string; v: boolean | null;
};

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

/* La foto se desplaza según su profundidad: lo cercano se mueve más que lo lejano. */
const FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform sampler2D uDepth;
uniform vec2 uScale;
uniform vec2 uOffset;
uniform vec2 uShift;
uniform float uAlpha;
void main() {
  vec2 uv = vUv * uScale + uOffset;
  float d = texture2D(uDepth, uv).r;
  vec2 p = uv + (d - 0.3) * uShift;
  d = texture2D(uDepth, p).r;
  p = uv + (d - 0.3) * uShift;
  gl_FragColor = vec4(texture2D(uTex, p).rgb, uAlpha);
}`;

const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
const smooth = (t: number) => t * t * (3 - 2 * t);

export default function CineRuntime() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let alive = true;
    let raf = 0;
    const undo: Array<() => void> = [];
    const listen = (target: EventTarget, type: string, fn: EventListener, opts?: AddEventListenerOptions) => {
      target.addEventListener(type, fn, opts);
      undo.push(() => target.removeEventListener(type, fn, opts));
    };

    // Bloques: la portada de Turbi (.scene) o las secciones del sitio marcadas con data-scene.
    const scenes = Array.from(document.querySelectorAll<HTMLElement>('.cine .scene, .rs-cine [data-scene]'));
    const film = document.querySelector<HTMLElement>('.cine .film, .rs-cine .film');
    const scrims = SCRIMS.map((name) => ({
      name, el: film?.querySelector<HTMLElement>(`.scrim--${name}`) ?? null, shown: -1,
    }));

    let vh = window.innerHeight;
    let vw = window.innerWidth;
    const small = vw <= 900 || vw / vh < 1;
    let dirty = true;                               // hay algo nuevo que dibujar

    const shots: Shot[] = film
      ? Array.from(film.querySelectorAll<HTMLElement>('.shot')).map((el) => {
          const pos = (el.dataset.pos || '50 50').split(' ').map((n) => parseFloat(n) / 100) as [number, number];
          return {
            el, src: (small ? el.dataset.srcM : el.dataset.src) || '', depth: el.dataset.depth || '',
            kind: el.dataset.kind === 'center' ? 'center' : 'std',
            scrim: (el.dataset.scrim as Scrim) || 'none', pos, delay: parseFloat(el.dataset.delay || '0') || 0,
            iw: 0, ih: 0, tex: null, dtex: null, asked: false, o: -1, t: '', v: null,
          };
        })
      : [];

    /* ---- WebGL: las fotos con profundidad ---- */
    const glCanvas = film?.querySelector<HTMLCanvasElement>('.film__gl') ?? null;
    let gl: WebGLRenderingContext | null = null;
    const uni: Record<string, WebGLUniformLocation | null> = {};
    let glOn = false;
    let glSolid = 0;

    function initGL() {
      if (!glCanvas || reduce) return;
      const ctx = glCanvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: false });
      if (!ctx) return;
      const make = (type: number, source: string) => {
        const sh = ctx.createShader(type);
        if (!sh) return null;
        ctx.shaderSource(sh, source); ctx.compileShader(sh);
        return ctx.getShaderParameter(sh, ctx.COMPILE_STATUS) ? sh : null;
      };
      const vs = make(ctx.VERTEX_SHADER, VERT);
      const fs = make(ctx.FRAGMENT_SHADER, FRAG);
      const prog = ctx.createProgram();
      if (!vs || !fs || !prog) return;
      ctx.attachShader(prog, vs); ctx.attachShader(prog, fs); ctx.linkProgram(prog);
      if (!ctx.getProgramParameter(prog, ctx.LINK_STATUS)) return;
      ctx.useProgram(prog);
      const buf = ctx.createBuffer();
      ctx.bindBuffer(ctx.ARRAY_BUFFER, buf);
      ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), ctx.STATIC_DRAW);
      const loc = ctx.getAttribLocation(prog, 'aPos');
      ctx.enableVertexAttribArray(loc);
      ctx.vertexAttribPointer(loc, 2, ctx.FLOAT, false, 0, 0);
      ctx.enable(ctx.BLEND);
      ctx.blendFunc(ctx.SRC_ALPHA, ctx.ONE_MINUS_SRC_ALPHA);
      ['uTex', 'uDepth', 'uScale', 'uOffset', 'uShift', 'uAlpha'].forEach((n) => { uni[n] = ctx.getUniformLocation(prog, n); });
      ctx.uniform1i(uni.uTex, 0);
      ctx.uniform1i(uni.uDepth, 1);
      gl = ctx;
      listen(glCanvas, 'webglcontextlost', (e) => { e.preventDefault(); gl = null; setGl(false); dirty = true; });
    }

    function makeTex(img: HTMLImageElement) {
      if (!gl) return null;
      const max = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
      if (img.naturalWidth > max || img.naturalHeight > max) return null;
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      return t;
    }

    /* Carga perezosa: cada foto (y su profundidad) se pide cuando su bloque se acerca. */
    function ask(i: number, done?: () => void) {
      const s = shots[i];
      if (!s || !s.src) { if (done) done(); return; }
      if (s.asked) { if (done) done(); return; }
      s.asked = true;
      const im = new Image();
      im.decoding = 'async';
      im.onload = () => {
        if (!alive) return;
        s.iw = im.naturalWidth; s.ih = im.naturalHeight;
        s.el.style.backgroundImage = `url(${s.src})`;
        s.tex = makeTex(im);
        dirty = true;
        if (done) done();
      };
      im.onerror = () => { if (done) done(); };
      im.src = s.src;
      if (gl && s.depth) {
        const dm = new Image();
        dm.decoding = 'async';
        dm.onload = () => { if (alive) { s.dtex = makeTex(dm); dirty = true; } };
        dm.src = s.depth;
      }
    }

    function setGl(next: boolean) {
      if (!film || next === glOn) return;
      glOn = next;
      window.clearTimeout(glSolid);
      if (next) {
        film.classList.add('is-gl');
        glSolid = window.setTimeout(() => film.classList.add('is-gl-solid'), 760);
      } else {
        film.classList.remove('is-gl', 'is-gl-solid');
        shots.forEach((s) => { s.t = ''; });
      }
    }

    function sizeGL() {
      if (!gl || !glCanvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.round(vw * dpr), h = Math.round(vh * dpr);
      if (glCanvas.width !== w || glCanvas.height !== h) { glCanvas.width = w; glCanvas.height = h; }
      gl.viewport(0, 0, w, h);
    }

    /* ---- Medidas ---- */
    let tops: number[] = [];
    let heights: number[] = [];
    function measure() {
      vh = window.innerHeight; vw = window.innerWidth;
      tops = scenes.map((s) => s.getBoundingClientRect().top + window.scrollY);
      heights = scenes.map((s) => s.offsetHeight);
      sizeGL();
      dirty = true;
    }

    /* ---- Fotos ---- */
    let px = 0, py = 0, tx = 0, ty = 0;      // puntero suavizado
    const a: number[] = [];                  // cuánto se ve cada foto
    const veil: number[] = [];               // cuánto pesa su sombra de lectura

    function filmFrame(y: number) {
      const n = Math.min(shots.length, scenes.length);
      if (!n) return;
      // El cambio de bloque va en dos tiempos para que nunca se vean dos fotos mezcladas:
      // primero entra la sombra de lectura del bloque nuevo y, ya debajo de ella, se cambia la foto.
      const c = y + vh * 0.5, fade = vh * 0.6;
      let best = 0;
      for (let i = 0; i < n; i++) {
        // delay: el cambio se hace más abajo, cuando el bloque ya tapa la pantalla con sus propios fondos.
        const t = i === 0 ? 1 : clamp((c - (tops[i] + shots[i].delay * vh - fade * 0.5)) / fade, 0, 1);
        veil[i] = i === 0 ? 1 : smooth(clamp(t * 2, 0, 1));
        a[i] = i === 0 ? 1 : smooth(clamp(t * 2 - 1, 0, 1));
        if (t > 0.5) best = i;
      }
      ask(best); ask(best + 1); ask(best - 1);

      // Peso de cada sombra de lectura
      const weights: Record<Scrim, number> = { veil: 0, hero: 0, deep: 0, none: 0 };
      let remVeil = 1;
      for (let i = n - 1; i >= 0 && remVeil > 0.001; i--) {
        weights[shots[i].scrim] += veil[i] * remVeil;
        remVeil *= 1 - veil[i];
      }

      // Qué fotos se ven en este cuadro
      let rem = 1;
      let canGl = !!gl;
      const visible: number[] = [];
      for (let i = n - 1; i >= 0; i--) {
        const s = shots[i];
        const show = a[i] > 0.001 && rem > 0.001;
        if (show !== s.v) { s.v = show; s.el.style.visibility = show ? 'visible' : 'hidden'; }
        if (!show) continue;
        visible.unshift(i);
        rem *= 1 - a[i];
        if (!s.tex || !s.dtex) canGl = false;
        if (Math.abs(a[i] - s.o) > 0.003) { s.o = a[i]; s.el.style.opacity = a[i].toFixed(3); }
      }
      setGl(canGl);

      if (gl && glOn) gl.clear(gl.COLOR_BUFFER_BIT);
      for (let k = 0; k < visible.length; k++) {
        const i = visible[k];
        const s = shots[i];
        const local = clamp((y + vh - tops[i]) / (heights[i] + vh), 0, 1);
        const sc = reduce ? 1.1 : 1.16 - 0.1 * local;
        const dx = reduce ? 0 : -px * 12;
        const dy = reduce ? 0 : (0.5 - local) * 46 - py * 8;
        if (gl && glOn && s.tex && s.dtex) {
          // Misma geometría que el fondo CSS (cover + posición + empuje), expresada como UV.
          const bw = vw * 1.1, bh = vh * (s.kind === 'center' ? 1.71 : 1.1);
          const bx = -vw * 0.05, by = -vh * 0.05;
          const fit = Math.max(bw / s.iw, bh / s.ih);
          const iw = s.iw * fit, ih = s.ih * fit;
          const ox = (bw - iw) * s.pos[0], oy = (bh - ih) * s.pos[1];
          const cx = bx + bw / 2, cy = by + bh / 2;
          gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, s.tex);
          gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, s.dtex);
          gl.uniform2f(uni.uScale, vw / (sc * iw), vh / (sc * ih));
          gl.uniform2f(uni.uOffset, (cx - (dx + cx) / sc - bx - ox) / iw, (cy - (dy + cy) / sc - by - oy) / ih);
          gl.uniform2f(uni.uShift, px * 0.03, py * 0.02 + (local - 0.5) * 0.028);
          gl.uniform1f(uni.uAlpha, k === 0 ? 1 : a[i]);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        } else if (!reduce) {
          const tr = `translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0) scale(${sc.toFixed(4)})`;
          if (tr !== s.t) { s.t = tr; s.el.style.transform = tr; }
        }
      }

      scrims.forEach((sc) => {
        const w = weights[sc.name];
        if (sc.el && Math.abs(w - sc.shown) > 0.008) { sc.shown = w; sc.el.style.opacity = w.toFixed(3); }
      });
    }

    /* ---- Entrada de cada sección de la página de Turbi (una sola vez) ---- */
    const page = document.querySelector<HTMLElement>('.cine');
    const reveals = Array.from(document.querySelectorAll<HTMLElement>('.cine [data-reveal]'));
    if ('IntersectionObserver' in window && !reduce && page) {
      const seen = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-in');
          seen.unobserve(e.target);
        });
      }, { rootMargin: '0px 0px -15% 0px', threshold: 0.05 });
      reveals.forEach((el) => seen.observe(el));
      // Solo ahora, con el observador ya en marcha, el CSS puede ocultar lo que aún no se ha visto.
      page.classList.add('is-ready');
      undo.push(() => { seen.disconnect(); page.classList.remove('is-ready'); });
    }

    /* ---- Bucle: solo dibuja cuando algo cambió ---- */
    let lastY = -1;
    function frame() {
      if (!alive) return;
      const y = window.scrollY;
      const moving = Math.abs(tx - px) > 0.0005 || Math.abs(ty - py) > 0.0005;
      if (moving) { px += (tx - px) * 0.05; py += (ty - py) * 0.05; }
      if (film && (dirty || moving || y !== lastY)) {
        dirty = false;
        lastY = y;
        filmFrame(y);
      }
      raf = requestAnimationFrame(frame);
    }

    if (finePointer && !reduce) {
      listen(window, 'pointermove', ((e: PointerEvent) => { tx = e.clientX / vw - 0.5; ty = e.clientY / vh - 0.5; }) as EventListener, { passive: true });
    }
    listen(window, 'resize', measure, { passive: true });
    listen(window, 'load', measure);
    // Las secciones del sitio cargan por partes y cambian de alto: se vuelve a medir cuando eso pasa.
    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => measure());
      scenes.forEach((s) => ro.observe(s));
      undo.push(() => ro.disconnect());
    }

    initGL();
    measure();

    // Primero la foto que se ve; con la página ya a la vista, las demás se traen de una en una.
    const fontsReady: Promise<unknown> = document.fonts?.ready ?? Promise.resolve();
    const firstShot = new Promise<void>((res) => { if (shots.length) ask(0, res); else res(); });
    Promise.all([fontsReady, firstShot]).then(() => { if (alive) measure(); });
    let next = 1;
    const more = () => { if (alive && next < shots.length) ask(next++, () => window.setTimeout(more, 350)); };
    const later = window.setTimeout(more, 1800);

    raf = requestAnimationFrame(frame);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.clearTimeout(glSolid);
      window.clearTimeout(later);
      undo.forEach((fn) => fn());
    };
  }, []);

  return null;
}
