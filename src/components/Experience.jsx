/* ══════════════════════════════════════════════════════════════════════════════
   Experience — Timeline vertical de trayectoria profesional (formato CV técnico)
   Estructura adoptada del blueprint "Hamza Structure · Violet Identity".
   Identidad visual propia: paleta Violet Edition.
   ══════════════════════════════════════════════════════════════════════════════ */
import Ic from './Ic.jsx';

const ENTRIES = [
  {
    role: 'AI Engineer Freelance · Independiente',
    org: 'Proyectos propios y clientes directos',
    period: '2024 — Presente',
    type: 'Experiencia profesional',
    icon: 'brain',
    bullets: [
      'Diseño y despliegue de flotas de agentes autónomos con orquestador central, subagentes efímeros y memoria persistente (LangGraph + ChromaDB) operando 24/7.',
      'Arquitecturas RAG en producción: chunking estratégico, embeddings densos y recuperación semántica sobre bases vectoriales.',
      'Computer Vision aplicada: detección de EPI con YOLOv8/YOLOv11 al 79% de confianza y clasificación a gran escala con 94.67% de accuracy sobre 25.000+ imágenes.',
      'NLP en español: fine-tuning de DistilBERT, GPT-2 ES y mT5; Seq2Seq con atención de Bahdanau al 98.87% de fidelidad.',
    ],
    tech: ['LangGraph', 'ChromaDB', 'YOLOv11', 'PyTorch', 'FastAPI', 'Docker'],
  },
  {
    role: 'Automatizaciones n8n en Producción',
    org: 'Clientes · Google Workspace + Supabase + Gemini',
    period: '2024 — Presente',
    type: 'Experiencia profesional',
    icon: 'workflow',
    bullets: [
      'Agente productivo con acceso completo a Google Drive y Sheets, memoria de usuario por chat_id en Supabase y 6 herramientas HTTP orquestadas por Gemini.',
      'Flujos de 17 nodos desplegados con Cloudflare Tunnel para webhooks seguros, sin exponer puertos del router.',
      'Operación del ecosistema Google completo desde Telegram en lenguaje natural, 24/7 sin intervención humana.',
    ],
    tech: ['n8n', 'Gemini 2.5', 'Supabase', 'Google Workspace', 'Cloudflare Tunnel'],
  },
  {
    role: 'Formación Autodidacta + Proyectos Aplicados',
    org: 'Deep Learning · NLP · Sistemas Multi-Agente',
    period: 'Formación continua',
    type: 'Formación',
    icon: 'layers',
    bullets: [
      'Base matemática sólida aplicada: álgebra lineal, estadística bayesiana y optimización de modelos (Adam / SGD).',
      'Deep Learning y NLP validados con proyectos reales en producción, no con tutoriales: cada tecnología del stack tiene un sistema desplegado detrás.',
      'Principio de trabajo: «Data > Architecture» — la calidad de los datos y la resolución causal de problemas superan la complejidad del modelo.',
    ],
    tech: ['PyTorch', 'TensorFlow', 'Scikit-Learn', 'Transformers', 'MLOps'],
  },
];

const Experience = () => (
  <section id="experience" className="relative py-24 px-5">
    <div className="max-w-6xl mx-auto">
      {/* Encabezado */}
      <div className="reveal mb-14 max-w-2xl">
        <div className="sec-label mb-4">experience</div>
        <h2 className="display text-white mb-4" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)' }}>
          Trayectoria <span className="grad-acid">profesional</span>
        </h2>
        <p className="txt-dim text-[15px] leading-relaxed">
          Sistemas construidos y desplegados en producción. Cada entrada resume trabajo real
          con métricas verificables, no formación teórica.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Riel vertical */}
        <div
          className="absolute left-[19px] top-2 bottom-2 w-px hidden sm:block"
          style={{
            background:
              'linear-gradient(180deg, rgba(168,85,247,0.55) 0%, rgba(168,85,247,0.18) 55%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        <div className="space-y-4">
          {ENTRIES.map((e, i) => (
            <div
              key={i}
              className="reveal reveal-l relative flex gap-4 sm:gap-5"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              {/* Nodo del riel */}
              <div className="hidden sm:flex w-10 h-10 rounded-xl border border-[#a855f7]/35 bg-[#a855f7]/[0.09] flex-shrink-0 items-center justify-center z-10 text-[#c4a2fd]">
                <Ic n={e.icon} s={17} />
              </div>

              {/* Tarjeta */}
              <div className="flex-1 card-hover card-accent surface p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="sm:hidden text-[#c4a2fd]">
                        <Ic n={e.icon} s={14} />
                      </span>
                      <span className="text-[10px] mono uppercase tracking-[0.14em] text-[#c4a2fd] font-bold">
                        {e.type}
                      </span>
                    </div>
                    <h3 className="text-white font-bold text-[15.5px] leading-tight tracking-tight">
                      {e.role}
                    </h3>
                    <p className="txt-dim text-[12.5px] mt-1">{e.org}</p>
                  </div>
                  <span className="text-[11px] mono font-bold text-[#c8ff2e] whitespace-nowrap sm:pt-1">
                    {e.period}
                  </span>
                </div>

                {/* Bullets de logros */}
                <ul className="space-y-2 mb-4 mt-3">
                  {e.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2.5">
                      <span className="mt-[6px] w-1 h-1 rounded-full bg-[#a855f7] flex-shrink-0" />
                      <span className="txt-dim text-[12.5px] leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>

                {/* Stack chips */}
                <div className="flex flex-wrap gap-1.5">
                  {e.tech.map((t, j) => (
                    <span key={j} className="chip text-[10.5px] py-1 px-2.5">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
