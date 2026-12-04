'use client';

/**
 * Relieve de Turbi para el recorrido de la portada (solo escritorio).
 *
 * El recorrido ya funciona con imágenes fijas recortadas por cada capítulo (ver TurbiStory).
 * Este componente dibuja lo mismo con volumen: un único lienzo fijo donde cada versión de Turbi
 * se pinta solo dentro de la franja de pantalla que ocupa su capítulo, así el traje cambia
 * exactamente en el borde entre dos colores. El personaje sigue al mouse y gira un poco a
 * medida que se avanza; queda de frente justo cuando pasa el borde.
 *
 * Sin WebGL, con "movimiento reducido" o en pantallas pequeñas no hace nada y quedan las imágenes.
 */
import { useEffect, useRef } from 'react';
import { RELIEF_FRAG, RELIEF_VERT } from '@/components/cine/reliefShaders';
import styles from './TurbiStory.module.css';

type State = { src: string; depth: string };
/* three se usa sin tipos en este proyecto (src/types/three.d.ts): basta con lo que aquí se toca. */
type Tex = { dispose(): void };

export default function TurbiStoryStage({ states }: { states: State[] }) {
    const hostRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const host = hostRef.current;
        const canvas = canvasRef.current;
        const section = host?.parentElement;
        if (!host || !canvas || !section) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (!('IntersectionObserver' in window)) return;
        const wide = window.matchMedia('(min-width: 901px) and (min-aspect-ratio: 1/1)');
        if (!wide.matches) return;

        const panels = Array.from(section.querySelectorAll<HTMLElement>('[data-panel]'));
        const lastFigure = panels[panels.length - 1]?.querySelector<HTMLElement>(`.${styles.figure}`) ?? null;
        let alive = true;
        let raf = 0;
        let visible = false;
        let started = false;
        let stop = () => {};

        async function start() {
            const THREE = await import('three');
            if (!alive || !canvas || !section) return;

            let renderer;
            try {
                renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
            } catch {
                return;                                     // sin WebGL: quedan las imágenes
            }
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
            renderer.setClearColor(0x000000, 0);
            renderer.autoClear = false;

            // Las versiones repetidas (el cierre vuelve al original) comparten textura.
            const loader = new THREE.TextureLoader();
            const cache = new Map<string, Promise<Tex>>();
            const load = (url: string) => {
                if (!cache.has(url)) cache.set(url, loader.loadAsync(url));
                return cache.get(url)!;
            };
            let tex: Array<{ map: Tex; depth: Tex }>;
            try {
                tex = await Promise.all(states.map(async (s) => {
                    const [map, depth] = await Promise.all([load(s.src), load(s.depth)]);
                    return { map, depth };
                }));
            } catch {
                renderer.dispose();
                return;
            }
            const dispose = () => {
                cache.forEach((p) => { p.then((t) => t.dispose()).catch(() => {}); });
                renderer.dispose();
            };
            if (!alive) { dispose(); return; }

            const H = 2, W = 1.5;                                                     // todas las imágenes son 3:4
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 30);
            camera.position.z = (1.24 * H) / (2 * Math.tan((14 * Math.PI) / 180));   // el lienzo es 24 % mayor que la imagen
            const geo = new THREE.PlaneGeometry(W, H, 200, 267);
            const light = new THREE.Vector2(0.2, 0.5);
            const mat = new THREE.ShaderMaterial({
                uniforms: { uMap: { value: tex[0].map }, uDepth: { value: tex[0].depth }, uAmp: { value: 0.5 }, uLight: { value: light } },
                vertexShader: RELIEF_VERT,
                fragmentShader: RELIEF_FRAG,
                transparent: true,
            });
            const mesh = new THREE.Mesh(geo, mat);
            scene.add(mesh);

            // Sitio del lienzo en pantalla cuando está fijo (sin la subida del cierre, ver "lift").
            const box = { left: 0, top: 0, width: 0, height: 0 };
            let lift = 0;
            let dirty = true;
            const size = () => {
                const r = canvas.getBoundingClientRect();
                if (!r.width || !r.height) return;
                const resized = r.width !== box.width || r.height !== box.height;
                box.left = r.left; box.top = r.top + lift; box.width = r.width; box.height = r.height;
                if (resized) {
                    renderer.setSize(r.width, r.height, false);
                    camera.aspect = r.width / r.height;
                    camera.updateProjectionMatrix();
                }
                dirty = true;
            };
            size();
            const ro = new ResizeObserver(size);
            ro.observe(canvas);
            window.addEventListener('resize', size);        // al cambiar el alto puede moverse sin cambiar de tamaño

            let tx = 0, ty = 0, rx = 0, ry = 0;
            const onMove = (e: PointerEvent) => {
                ty = Math.max(-1, Math.min(1, (e.clientX - (box.left + box.width / 2)) / (window.innerWidth * 0.5))) * 0.32;
                tx = Math.max(-1, Math.min(1, (e.clientY - (box.top + box.height / 2)) / (window.innerHeight * 0.5))) * 0.16;
            };
            if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                window.addEventListener('pointermove', onMove, { passive: true });
            }

            let lastY = -1;
            let shown = false;
            const frame = () => {
                if (!alive) return;
                raf = requestAnimationFrame(frame);
                if (!visible || !wide.matches) return;

                // Avance por capítulos: entero justo cuando el borde entre dos pasa por el centro de la pantalla.
                const rects = panels.map((p) => p.getBoundingClientRect());
                const mid = window.innerHeight / 2;
                let prog = 0;
                for (let k = 0; k < rects.length; k++) {
                    if (mid >= rects[k].top) prog = k + Math.min(1, (mid - rects[k].top) / Math.max(1, rects[k].height));
                }
                const turn = Math.sin(prog * Math.PI) * 0.2;        // de frente en cada borde, un poco girado entre uno y otro

                const y = window.scrollY;
                const goalY = ty + turn;
                const moving = Math.abs(goalY - ry) > 0.0004 || Math.abs(tx - rx) > 0.0004;
                if (!dirty && !moving && y === lastY) return;
                dirty = false;
                lastY = y;

                // En el cierre el personaje se suelta y sube con su bloque: eso lo decide el CSS con la
                // imagen del último capítulo, y el lienzo la acompaña.
                let up = 0;
                if (lastFigure) {
                    const fr = lastFigure.getBoundingClientRect();
                    up = box.top + box.height / 2 - (fr.top + fr.height / 2);
                    if (up < 0.5) up = 0;
                }
                if (up !== lift) {
                    lift = up;
                    canvas.style.setProperty('translate', lift ? `0 ${-lift}px` : 'none');
                }
                const boxTop = box.top - lift;
                const boxBottom = boxTop + box.height;

                ry += (goalY - ry) * 0.08;
                rx += (tx - rx) * 0.08;
                mesh.rotation.y = ry;
                mesh.rotation.x = rx;
                light.set(-ry * 2.2 + 0.2, rx * 2 + 0.5);

                renderer.setScissorTest(false);
                renderer.clear();
                renderer.setScissorTest(true);
                for (let k = 0; k < rects.length && k < tex.length; k++) {
                    const top = Math.max(rects[k].top, boxTop);
                    const bottom = Math.min(rects[k].bottom, boxBottom);
                    if (bottom - top < 0.5) continue;
                    renderer.setScissor(0, boxBottom - bottom, box.width, bottom - top);   // origen abajo a la izquierda
                    mat.uniforms.uMap.value = tex[k].map;
                    mat.uniforms.uDepth.value = tex[k].depth;
                    renderer.render(scene, camera);
                }
                if (!shown) { shown = true; section.classList.add(styles.is3d); }
            };
            raf = requestAnimationFrame(frame);

            stop = () => {
                ro.disconnect();
                window.removeEventListener('resize', size);
                window.removeEventListener('pointermove', onMove);
                canvas.style.removeProperty('translate');
                geo.dispose(); mat.dispose();
                dispose();
            };
        }

        // Se prepara un poco antes de que el recorrido entre en pantalla.
        const io = new IntersectionObserver(([e]) => {
            visible = e.isIntersecting;
            if (visible && !started) { started = true; start(); }
        }, { rootMargin: '600px 0px' });
        io.observe(section);

        return () => {
            alive = false;
            cancelAnimationFrame(raf);
            io.disconnect();
            stop();
            section.classList.remove(styles.is3d);
        };
    }, [states]);

    return (
        <div ref={hostRef} className={styles.stage} aria-hidden="true">
            <canvas ref={canvasRef} className={styles.canvas} />
        </div>
    );
}
