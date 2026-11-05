/* ══════════════════════════════════════════════════════════════════
   Lab — Timeline de hitos de investigación + radar de habilidades
   ══════════════════════════════════════════════════════════════════ */
import Ic from './Ic.jsx';
import Radar from './Radar.jsx';

const MILESTONES = [
  {
    title: 'Detección de EPI con YOLO',
    result: '79% conf.',
    img: './img/proj_ml.webp',
    desc: 'Pipeline de detección de equipos de protección con solución a la discrepancia de resolución train-pred y ajuste fino de NMS/IoU.',
    tags: ['YOLOv11', 'PyTorch', 'OpenCV'],
  },
  {
    title: 'Clasificación a Gran Escala',
    result: '94.67%',
    img: './img/proj_analytics.webp',
    desc: 'Dataset de 25.000+ imágenes en 6 categorías. Superó a Xception y EfficientNet aplicando ingeniería de datos sobre arquitectura.',
    tags: ['TensorFlow', 'CNN', 'Augmentation'],
  },
  {
    title: 'Seq2Seq + Atención de Bahdanau',
    result: '98.87%',
    img: './img/proj_n8n.webp',
    desc: 'Mecanismo de atención sobre Seq2Seq para resúmenes abstractivos, con attention heatmaps para interpretabilidad del modelo.',
    tags: ['Bahdanau', 'RNN', 'Seq2Seq'],
  },
  {
    title: 'Fine-Tuning de Transformers ES',
    result: 'NLU ES',
    img: './img/proj_telegram.webp',
    desc: 'Adaptación de DistilBERT, GPT-2 en español y mT5 para sarcasmo, ambigüedad lingüística y resúmenes con control de alucinaciones.',
    tags: ['DistilBERT', 'GPT-2', 'mT5'],
  },
];

const RADAR = [
  { l: 'Deep Learning', v: 90 },
  { l: 'NLP', v: 88 },
  { l: 'Visión IA', v: 86 },
  { l: 'Agentes', v: 92 },
  { l: 'Backend', v: 84 },
  { l: 'Python', v: 93 },
];

const Lab = () => (
  <section id="laboratorio" className="relative py-24 px-5">
    <div className="max-w-6xl mx-auto">
      {/* Encabezado */}
      <div className="reveal mb-14 max-w-2xl">
        <div className="sec-label mb-4">experiments</div>
        <h2 className="display text-white mb-4" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)' }}>
          Laboratorio de <span className="txt-outline">modelos</span>
        </h2>
        <p className="txt-dim text-[15px] leading-relaxed">
          Hitos de investigación documentados con métricas reales. Cada experimento
          dejó una lección técnica aplicable a producción.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8 items-start">
        {/* Timeline */}
        <div className="relative">
          <div className="tl-rail hidden sm:block" />
          <div className="space-y-4">
            {MILESTONES.map((m, i) => (
              <div
                key={i}
                className="reveal reveal-l relative flex gap-4"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {/* Nodo */}
                <div className="hidden sm:flex w-8 h-8 rounded-full border border-[#c8ff2e]/40 bg-[#c8ff2e]/[0.08] flex-shrink-0 items-center justify-center z-10">
                  <span className="text-[10px] font-black text-[#c8ff2e] mono">{i + 1}</span>
                </div>

                {/* Tarjeta */}
                <div className="flex-1 card-hover surface overflow-hidden">
                  <div className="flex">
                    <div className="w-24 flex-shrink-0 img-wrap" style={{ minHeight: '96px' }}>
                      <img src={m.img} alt={m.title} loading="lazy" />
                    </div>
                    <div className="flex-1 p-4">
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <h3 className="font-bold text-white text-[13.5px] leading-tight tracking-tight">
                          {m.title}
                        </h3>
                        <span className="text-[11px] font-black text-[#c8ff2e] mono whitespace-nowrap">
                          {m.result}
                        </span>
                      </div>
                      <p className="txt-mute text-[11.5px] leading-relaxed mb-2.5">{m.desc}</p>
                      <div className="flex flex-wrap gap-1">
                        {m.tags.map((t, j) => (
                          <span key={j} className="chip text-[9.5px] py-0.5 px-2">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Radar + barras */}
        <div className="reveal reveal-r surface p-6 flex flex-col items-center">
          <h3 className="text-white font-bold text-[15px] mb-0.5 text-center tracking-tight">
            Perfil de habilidades
          </h3>
          <p className="txt-mute text-[11px] text-center mb-4">Dominio técnico autoevaluado</p>

          <Radar skills={RADAR} size={250} />

          <div className="mt-5 w-full space-y-3">
            {RADAR.map((s, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <span className="txt-dim text-[11px] w-24 flex-shrink-0">{s.l}</span>
                <div className="flex-1 skill-track">
                  <div className="skill-fill" style={{ '--w': `${s.v}%` }} />
                </div>
                <span className="text-[#c8ff2e] text-[10.5px] mono font-bold w-7 text-right">
                  {s.v}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Lab;
