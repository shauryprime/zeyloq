import React, { useEffect, useRef } from 'react';
import type { SceneMode } from '../core/hubs';
import { renderScene } from './renderers';

interface Props {
  mode: SceneMode;
  quality: 'full' | 'lite';
}

export const SceneCanvas: React.FC<Props> = ({ mode, quality }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const modeRef = useRef(mode);
  const qualityRef = useRef(quality);

  modeRef.current = mode;
  qualityRef.current = quality;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = qualityRef.current === 'lite' ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = (now - start) * 0.001;
      renderScene(modeRef.current, {
        ctx,
        w: window.innerWidth,
        h: window.innerHeight,
        t,
        mx: pointerRef.current.x,
        my: pointerRef.current.y,
        lite: qualityRef.current === 'lite'
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="no-print fixed inset-0 -z-10 h-full w-full pointer-events-none"
    />
  );
};
