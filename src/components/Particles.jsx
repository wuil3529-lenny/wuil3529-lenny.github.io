/* ══════════════════════════════════════════════════════════════
   Particles — Partículas flotantes de fondo
   Migrado 1:1 del index.html original (778 líneas)
   ══════════════════════════════════════════════════════════════ */
import { useMemo } from 'react';

const Particles = () => {
  const pts = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        s: Math.random() * 2.5 + 0.5,
        d: Math.random() * 6,
        dur: Math.random() * 8 + 8,
        c: i % 3 === 0 ? '#3b82f6' : i % 3 === 1 ? '#8b5cf6' : '#06b6d4',
      })),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {pts.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.s,
            height: p.s,
            background: p.c,
            opacity: 0.12,
            animation: `float ${p.dur}s ${p.d}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  );
};

export default Particles;
