/* ══════════════════════════════════════════════════════════════════
   Radar — Gráfico radial SVG de habilidades (paleta lima/cian)
   ══════════════════════════════════════════════════════════════════ */

const Radar = ({ skills, size = 280 }) => {
  const cx = size / 2;
  const cy = size / 2;
  const R = size * 0.32;
  const n = skills.length;

  const pt = (angle, r) => {
    const rad = ((angle - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };

  const angles = skills.map((_, i) => (360 / n) * i);

  const grids = [1, 2, 3, 4].map((level) => {
    const r = (R / 4) * level;
    return (
      angles
        .map((a, i) => `${i === 0 ? 'M' : 'L'}${pt(a, r).x.toFixed(1)} ${pt(a, r).y.toFixed(1)}`)
        .join(' ') + 'Z'
    );
  });

  const data =
    skills
      .map((s, i) => {
        const { x, y } = pt(angles[i], (s.v / 100) * R);
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ') + 'Z';

  return (
    <svg width={size} height={size} role="img" aria-label="Gráfico radial de habilidades técnicas">
      <defs>
        <radialGradient id="radarFill" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#c8ff2e" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#4de8d0" stopOpacity="0.06" />
        </radialGradient>
        <filter id="radarGlow">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Rejilla */}
      {grids.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
      ))}

      {/* Ejes */}
      {angles.map((a, i) => {
        const p = pt(a, R);
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={p.x}
            y2={p.y}
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />
        );
      })}

      {/* Área de datos */}
      <path
        d={data}
        fill="url(#radarFill)"
        stroke="#c8ff2e"
        strokeWidth="1.8"
        strokeLinejoin="round"
        filter="url(#radarGlow)"
      />

      {/* Vértices */}
      {skills.map((s, i) => {
        const { x, y } = pt(angles[i], (s.v / 100) * R);
        return <circle key={i} cx={x} cy={y} r="3.5" fill="#c8ff2e" stroke="#08090a" strokeWidth="1.5" />;
      })}

      {/* Etiquetas */}
      {skills.map((s, i) => {
        const p = pt(angles[i], R + 26);
        return (
          <text
            key={i}
            x={p.x}
            y={p.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#8b9299"
            fontSize="9.5"
            fontFamily="Inter, sans-serif"
            fontWeight="600"
          >
            {s.l}
          </text>
        );
      })}
    </svg>
  );
};

export default Radar;
