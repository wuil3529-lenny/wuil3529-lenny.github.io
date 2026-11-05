/* ══════════════════════════════════════════════════════════════════════════════
   Skills — Fusión de Stack (6 categorías) + Radar (gráfico radial SVG)
   Sección única "#skills" del blueprint Hamza Structure · Violet Identity.
   ══════════════════════════════════════════════════════════════════════════════ */
import Ic from './Ic.jsx';
import Radar from './Radar.jsx';

const CATS = [
  {
    ic: 'eye',
    label: 'Computer Vision',
    desc: 'Detección y clasificación en tiempo real',
    items: ['YOLOv8 / YOLOv11', 'CNNs', 'ResNet', 'MobileNet', 'EfficientNet', 'TFLite Edge', 'NMS / IoU'],
  },
  {
    ic: 'activity',
    label: 'NLP & Transformers',
    desc: 'Comprensión y generación de lenguaje',
    items: ['DistilBERT', 'GPT-2 ES', 'mT5', 'Seq2Seq + Bahdanau', 'BiLSTM', 'TF-IDF + SVM'],
  },
  {
    ic: 'database',
    label: 'RAG & Vector DB',
    desc: 'Recuperación semántica de conocimiento',
    items: ['ChromaDB', 'Embeddings densos', 'Similitud coseno', 'Chunking estratégico', 'Vector Stores'],
  },
  {
    ic: 'workflow',
    label: 'Agentes Autónomos',
    desc: 'Orquestación de flotas multi-agente',
    items: ['LangGraph', 'LangChain', 'Reflexion / LATS', 'n8n', 'Playwright CDP', 'Cloudflare Tunnels'],
  },
  {
    ic: 'server',
    label: 'Backend & DevOps',
    desc: 'Despliegue y operación en producción',
    items: ['Python', 'FastAPI', 'Uvicorn', 'Docker', 'Docker Compose', 'Git / CI-CD', 'MLOps'],
  },
  {
    ic: 'brain',
    label: 'ML & Matemáticas',
    desc: 'Fundamentos y optimización de modelos',
    items: ['PyTorch', 'TensorFlow / Keras', 'Scikit-Learn', 'Adam / SGD', 'Álgebra lineal', 'Estadística bayesiana'],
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

const Skills = () => (
  <section id="skills" className="relative py-24 px-5">
    <div className="max-w-6xl mx-auto">
      {/* Encabezado */}
      <div className="reveal mb-14 max-w-2xl">
        <div className="sec-label mb-4">skills</div>
        <h2 className="display text-white mb-4" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)' }}>
          Competencias <span className="txt-outline">técnicas</span>
        </h2>
        <p className="txt-dim text-[15px] leading-relaxed">
          Herramientas dominadas a través de proyectos reales en producción, no de tutoriales.
          Cada tecnología aquí tiene un proyecto detrás que la respalda.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1.45fr_1fr] gap-6 items-start">
        {/* Grid de categorías */}
        <div className="grid sm:grid-cols-2 gap-4">
          {CATS.map((cat, i) => (
            <div
              key={i}
              className="reveal card-hover card-accent surface p-5 group"
              style={{ transitionDelay: `${i * 55}ms` }}
            >
              <div className="flex items-start justify-between mb-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#a855f7]/[0.09] border border-[#a855f7]/25 flex items-center justify-center text-[#c4a2fd] group-hover:bg-[#a855f7]/[0.15] transition-colors">
                  <Ic n={cat.ic} s={18} />
                </div>
                <span className="text-[10px] mono txt-mute">0{i + 1}</span>
              </div>

              <h3 className="text-white font-bold text-[14.5px] mb-1 tracking-tight">{cat.label}</h3>
              <p className="txt-mute text-[11.5px] mb-3.5 leading-snug">{cat.desc}</p>

              <div className="flex flex-wrap gap-1.5">
                {cat.items.map((it, j) => (
                  <span key={j} className="chip text-[10.5px] py-1 px-2.5">
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Radar + barras */}
        <div className="reveal reveal-r surface p-6 flex flex-col items-center lg:sticky lg:top-24">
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
                <span className="text-[#c8ff2e] text-[10.5px] mono font-bold w-7 text-right">{s.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Skills;
