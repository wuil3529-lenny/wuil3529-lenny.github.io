/* ══════════════════════════════════════════════════════════════════════════════
   useMouseGlow — Halo de luz que sigue al ratón (rAF throttled)
   Devuelve un ref para el contenedor y actualiza variables CSS --mx / --my
   ══════════════════════════════════════════════════════════════════════════════ */
import { useEffect, useRef } from 'react';

const useMouseGlow = () => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respeto a "movimiento reducido"
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let raf = 0;
    let tx = 50;
    let ty = 50;
    let cx = 50;
    let cy = 50;

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 100;
      ty = ((e.clientY - r.top) / r.height) * 100;
    };

    const loop = () => {
      // Interpolación suave (lerp) para que el halo no sea robótico
      cx += (tx - cx) * 0.09;
      cy += (ty - cy) * 0.09;
      el.style.setProperty('--mx', `${cx}%`);
      el.style.setProperty('--my', `${cy}%`);
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return ref;
};

export default useMouseGlow;
