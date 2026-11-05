/* ══════════════════════════════════════════════════════════════════════════════
   Backdrop — Fondo ambiental global: rejilla, halos morados y partículas
   Paleta "Violet Edition" · Opacidad atenuada al 50% (blueprint Hamza Structure)
   ══════════════════════════════════════════════════════════════════════════════ */
import { useMemo } from 'react';

const Backdrop = () => {
  const pts = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        s: Math.random() * 2.2 + 0.6,
        delay: Math.random() * 7,
        dur: Math.random() * 9 + 9,
        c: i % 4 === 0 ? '#a855f7' : i % 4 === 1 ? '#4de8d0' : i % 4 === 2 ? '#c8ff2e' : '#c4a2fd',
        o: (Math.random() * 0.16 + 0.05) * 0.5,
      })),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Rejilla base — atenuada al 50% */}
      <div className="absolute inset-0 grid-bg opacity-35" />

      {/* Halos de color — atenuados al 50% */}
      <div className="absolute -top-40 -left-32 w-[520px] h-[520px] glow-acid opacity-50" />
      <div className="absolute top-1/3 -right-40 w-[560px] h-[560px] glow-cyan opacity-50" />
      <div className="absolute bottom-0 left-1/3 w-[480px] h-[480px] glow-violet opacity-35" />

      {/* Partículas flotantes — atenuadas al 50% */}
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
            opacity: p.o,
            animation: `floatY ${p.dur}s ${p.delay}s ease-in-out infinite`,
          }}
        />
      ))}

      {/* Viñeta inferior para fundir con el fondo */}
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#07060b] to-transparent" />
    </div>
  );
};

export default Backdrop;
