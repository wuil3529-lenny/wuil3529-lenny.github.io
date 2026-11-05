/* ══════════════════════════════════════════════════════════════════
   Marquee — Franja infinita de tecnologías (separador visual)
   ══════════════════════════════════════════════════════════════════ */

const ITEMS = [
  'YOLOv11',
  'LangGraph',
  'PyTorch',
  'FastAPI',
  'ChromaDB',
  'Docker',
  'Transformers',
  'n8n',
  'Playwright',
  'RAG',
  'Computer Vision',
  'Multi-Agent',
  'TensorFlow',
  'MLOps',
];

const Marquee = () => {
  // Duplicamos la lista para lograr el bucle continuo sin saltos
  const loop = [...ITEMS, ...ITEMS];

  return (
    <div className="relative py-6 border-y border-white/6 overflow-hidden bg-white/[0.012]">
      {/* Difuminado en los bordes */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#08090a] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#08090a] to-transparent z-10 pointer-events-none" />

      <div className="marquee-track items-center gap-8">
        {loop.map((item, i) => (
          <div key={i} className="flex items-center gap-8 flex-shrink-0">
            <span className="text-[12px] mono font-semibold txt-mute uppercase tracking-[0.14em] whitespace-nowrap">
              {item}
            </span>
            <span className="w-1 h-1 rounded-full bg-[#c8ff2e]/40 flex-shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
