'use client';

/**
 * Turbi en relieve 3D.
 * La imagen oficial se monta sobre una malla y cada punto se empuja hacia adelante según
 * su mapa de profundidad, así el personaje tiene volumen real y gira con el mouse.
 * Debajo queda la imagen normal: es lo que se ve sin JavaScript, sin WebGL o con movimiento reducido.
 */
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { RELIEF_FRAG, RELIEF_VERT } from './reliefShaders';

type Props = {
  src: string;
  depth: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
};

export default function TurbiRelief({ src, depth, alt, width, height, priority, className }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    let alive = true;
    let raf = 0;
    let visible = false;
    let started = false;
    let stop = () => {};

    async function start() {
      const THREE = await import('three');
      if (!alive || !host || !canvas) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      } catch {
        return;                                         // sin WebGL: queda la imagen
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);

      const loader = new THREE.TextureLoader();
      let map, dmap;
      try {
        [map, dmap] = await Promise.all([loader.loadAsync(src), loader.loadAsync(depth)]);
      } catch {
        renderer.dispose();
        return;
      }
      if (!alive) { map.dispose(); dmap.dispose(); renderer.dispose(); return; }

      const H = 2;
      const W = (H * width) / height;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 30);
      camera.position.z = (1.24 * H) / (2 * Math.tan((14 * Math.PI) / 180));   // el lienzo es 24 % mayor que la imagen
      const geo = new THREE.PlaneGeometry(W, H, 200, Math.round((200 * height) / width));
      const light = new THREE.Vector2(0.2, 0.5);
      const mat = new THREE.ShaderMaterial({
        uniforms: { uMap: { value: map }, uDepth: { value: dmap }, uAmp: { value: 0.5 }, uLight: { value: light } },
        vertexShader: RELIEF_VERT,
        fragmentShader: RELIEF_FRAG,
        transparent: true,
      });
      const mesh = new THREE.Mesh(geo, mat);
      scene.add(mesh);

      const size = () => {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      size();
      const ro = new ResizeObserver(size);
      ro.observe(canvas);

      // Objetivo del giro: el mouse en escritorio, el arrastre en táctil.
      let ty = 0, tx = 0, ry = 0, rx = 0;
      let dragging = false, lastX = 0, lastY = 0;
      const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      const onMove = (e: PointerEvent) => {
        if (dragging) {
          ty = Math.max(-0.45, Math.min(0.45, ty + (e.clientX - lastX) * 0.006));
          tx = Math.max(-0.28, Math.min(0.28, tx + (e.clientY - lastY) * 0.004));
          lastX = e.clientX; lastY = e.clientY;
        } else if (fine) {
          const r = host.getBoundingClientRect();
          ty = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.5))) * 0.4;
          tx = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight * 0.5))) * 0.2;
        }
      };
      const onDown = (e: PointerEvent) => { dragging = true; lastX = e.clientX; lastY = e.clientY; canvas.style.cursor = 'grabbing'; };
      const onUp = () => { dragging = false; canvas.style.cursor = ''; if (!fine) { ty = 0; tx = 0; } };
      window.addEventListener('pointermove', onMove, { passive: true });
      canvas.addEventListener('pointerdown', onDown);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);

      let shown = false;
      const frame = (t: number) => {
        if (!alive) return;
        raf = requestAnimationFrame(frame);
        if (!visible) return;
        // Sigue al mouse (o al dedo). En reposo apenas gira, lo justo para que se note el volumen;
        // no flota ni rebota.
        const idle = Math.sin(t * 0.0005) * 0.045;
        ry += (ty + idle - ry) * 0.07;
        rx += (tx - rx) * 0.07;
        mesh.rotation.y = ry;
        mesh.rotation.x = rx;
        light.set(-ry * 2.2 + 0.2, rx * 2 + 0.5);
        renderer.render(scene, camera);
        if (!shown) { shown = true; host.classList.add('is-3d'); }
      };
      raf = requestAnimationFrame(frame);

      stop = () => {
        ro.disconnect();
        window.removeEventListener('pointermove', onMove);
        canvas.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        geo.dispose(); mat.dispose(); map.dispose(); dmap.dispose(); renderer.dispose();
      };
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !started) { started = true; start(); }
    }, { rootMargin: '300px 0px' });
    io.observe(host);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      stop();
      host.classList.remove('is-3d');
    };
  }, [src, depth, width, height]);

  return (
    <div ref={hostRef} className={`relief${className ? ` ${className}` : ''}`}>
      <Image src={src} alt={alt} width={width} height={height} priority={priority} sizes="(max-width: 900px) 70vw, 420px" />
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
