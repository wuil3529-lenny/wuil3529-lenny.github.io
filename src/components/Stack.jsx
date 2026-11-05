/* ══════════════════════════════════════════════════════════════════
   Stack — Competencias técnicas reales (perfil actualizado)
   ══════════════════════════════════════════════════════════════════ */
import Ic from './Ic.jsx';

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

const Stack = () => (
  <section id="stack" className="relative py-24 px-5">
    <div className="max-w-6xl mx-auto">
      {/* Encabezado */}
      <div className="reveal mb-14 max-w-2xl">
        <div className="sec-label mb-4">tech_stack</div>
        <h2 className="display text-white mb-4" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)' }}>
          Competencias <span className="txt-outline">técnicas</span>
        </h2>
        <p className="txt-dim text-[15px] leading-relaxed">
          Herramientas dominadas a través de proyectos reales en producción, no de tutoriales.
          Cada tecnología aquí tiene un proyecto detrás que la respalda.
        </p>
      </div>

      {/* Grid de categorías */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CATS.map((cat, i) => (
          <div
            key={i}
            className="reveal card-hover card-accent surface p-6 group"
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#c8ff2e]/[0.07] border border-[#c8ff2e]/20 flex items-center justify-center text-[#c8ff2e] group-hover:bg-[#c8ff2e]/[0.12] transition-colors">
                <Ic n={cat.ic} s={18} />
              </div>
              <span className="text-[10px] mono txt-mute">0{i + 1}</span>
            </div>

            <h3 className="text-white font-bold text-[15px] mb-1 tracking-tight">{cat.label}</h3>
            <p className="txt-mute text-[11.5px] mb-4 leading-snug">{cat.desc}</p>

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
    </div>
  </section>
);

export default Stack;
