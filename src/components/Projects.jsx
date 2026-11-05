/* ══════════════════════════════════════════════════════════════════════════════
   Projects — Grid de tarjetas tipo CV + panel de detalle expandible
   Sección "#projects" del blueprint Hamza Structure · Violet Identity.
   Contenido real intacto (6 proyectos con métricas verificables).
   ══════════════════════════════════════════════════════════════════════════════ */
import { useState } from 'react';
import Ic from './Ic.jsx';

const PROJECTS = [
  {
    title: 'Tripulación IA',
    sub: 'Ecosistema Multi-Agente Autónomo',
    cat: 'Proyecto Insignia',
    img: './img/proj_zoro.webp',
    featured: true,
    desc: 'Flota de agentes autónomos con orquestador central y subagentes efímeros. Arquitectura distribuida en Docker con puente interactivo FastAPI + Playwright, memoria bifocal (grafo Obsidian + ChromaDB) y motor de QA Gherkin con bucle de autocorrección anti-bloqueos.',
    steps: [
      'Orquestador estratégico + 5 subagentes especializados con ciclo spawn → exec → kill',
      'Memoria bifocal: grafo Markdown en Obsidian + base vectorial ChromaDB',
      'Dashboard web en tiempo real con WebSockets y notas de voz interactivas',
      'Puente de control de navegador visible vía Playwright CDP (puerto 9222)',
      'Motor de QA Gherkin universal con reflexión y reintentos acotados',
    ],
    tech: ['LangGraph', 'FastAPI', 'Docker', 'ChromaDB', 'Playwright', 'WebSockets', 'Python'],
    metrics: [
      { v: '5', l: 'Agentes' },
      { v: '24/7', l: 'Autónomo' },
      { v: '0', l: 'Tokens idle' },
    ],
    impact: 'Un sistema que se auto-repara, aprende y ejecuta misiones complejas sin intervención humana',
  },
  {
    title: 'Detección de EPI',
    sub: 'Computer Vision Industrial con YOLO',
    cat: 'Visión · YOLO',
    img: './img/proj_ml.webp',
    desc: 'MVP de detección de Equipos de Protección Individual en entornos industriales. Detecta cascos, gorros, guantes, botas y tapabocas con pipeline de adaptación rápida a videos de clientes reales.',
    steps: [
      'Análisis arquitectónico de YOLO: backbone, neck y head optimizados',
      'Solución a la discrepancia de resolución train-pred (imgsz estricto)',
      'Calibración de umbrales de confianza y ajuste fino de NMS / IoU',
      'Elevación de confianza del modelo al 79% con datos reales del cliente',
    ],
    tech: ['YOLOv8', 'YOLOv11', 'PyTorch', 'OpenCV', 'NMS / IoU', 'Python'],
    metrics: [
      { v: '5', l: 'Clases EPI' },
      { v: '79%', l: 'Confianza' },
      { v: 'Real-time', l: 'Inferencia' },
    ],
    impact: 'Seguridad industrial automatizada: detección de riesgos en tiempo real sin supervisión humana',
  },
  {
    title: 'Clasificador de Paisajes',
    sub: 'Deep Learning a Gran Escala',
    cat: 'ML · Clasificación',
    img: './img/proj_analytics.webp',
    desc: 'Clasificador de imágenes en 6 categorías con dataset aumentado a más de 25.000 imágenes. Superó a Xception y EfficientNet bajo la premisa de ingeniería de datos sobre arquitectura.',
    steps: [
      'Dataset aumentado a 25.000+ imágenes en 6 categorías',
      'Comparativa rigurosa contra Xception y EfficientNet',
      'Data augmentation y balanceo de clases',
      'Principio Data > Architecture aplicado con resultados medibles',
    ],
    tech: ['TensorFlow', 'Keras', 'CNN', 'Data Augmentation', 'NumPy', 'Pandas'],
    metrics: [
      { v: '94.67%', l: 'Accuracy' },
      { v: '25K+', l: 'Imágenes' },
      { v: '6', l: 'Categorías' },
    ],
    impact: 'Demostración de que la calidad de los datos supera a la complejidad del modelo',
  },
  {
    title: 'Edge AI Móvil',
    sub: 'Clasificación en Dispositivos de Bajo Consumo',
    cat: 'Edge · TFLite',
    img: './img/proj_ide.webp',
    desc: 'Clasificador perros vs. gatos optimizado para despliegue en smartphones. EfficientNetB0 convertido a TensorFlow Lite para inferencia en dispositivos con recursos limitados.',
    steps: [
      'EfficientNetB0 con transfer learning desde ImageNet',
      'Conversión y cuantización a TensorFlow Lite (TFLite)',
      'Optimización de tamaño y latencia para móviles',
      'Validación de precisión post-cuantización',
    ],
    tech: ['EfficientNetB0', 'TFLite', 'TensorFlow', 'Transfer Learning', 'Python'],
    metrics: [
      { v: '91.24%', l: 'Accuracy' },
      { v: 'TFLite', l: 'Formato' },
      { v: 'Edge', l: 'Deploy' },
    ],
    impact: 'IA que corre en el bolsillo del usuario, sin depender de la nube',
  },
  {
    title: 'NLP en Español',
    sub: 'Sentimiento, Resúmenes y Generación',
    cat: 'NLP · Transformers',
    img: './img/proj_n8n.webp',
    desc: 'Suite de modelos de lenguaje en español: clasificación de sentimiento, resúmenes abstractivos y generación de texto con control de alucinaciones. Desde TF-IDF clásico hasta Transformers fine-tuneados.',
    steps: [
      'TF-IDF + SVM con bigramas para negaciones idiomáticas → 96% precisión',
      'LSTM (96.6%) y BiLSTM (96.5%) para dependencias temporales largas',
      'Seq2Seq con Atención de Bahdanau → 98.87% de fidelidad',
      'Fine-tuning de DistilBERT, GPT-2 ES y mT5 con control de repetición',
    ],
    tech: ['DistilBERT', 'GPT-2', 'mT5', 'Hugging Face', 'Bahdanau', 'BiLSTM'],
    metrics: [
      { v: '98.87%', l: 'Seq2Seq' },
      { v: '96%', l: 'Sentimiento' },
      { v: '4+', l: 'Arquitecturas' },
    ],
    impact: 'Comprensión profunda del español: de la ironía al resumen abstractivo automático',
  },
  {
    title: 'Automatización n8n',
    sub: 'Agentes en Producción con Google Workspace',
    cat: 'n8n · Producción',
    img: './img/proj_telegram.webp',
    desc: 'Agente productivo para cliente con acceso completo a Google Drive y Sheets, memoria de usuario en Supabase y 6 herramientas HTTP orquestadas por Gemini. Gestiona todo el Workspace desde Telegram en lenguaje natural.',
    steps: [
      'Webhook → Code (unwrap) → IF foto → normalización → AI Agent',
      '6 tools HTTP: buscar Drive, seleccionar, leer, escribir y editar celdas',
      'Supabase persiste el archivo activo por chat_id — estado por usuario',
      'Cloudflare Tunnel para webhooks seguros sin abrir puertos del router',
    ],
    tech: ['n8n', 'Gemini 2.5', 'Telegram API', 'Google Drive', 'Google Sheets', 'Supabase'],
    metrics: [
      { v: '17', l: 'Nodos n8n' },
      { v: '6', l: 'Tools HTTP' },
      { v: '24/7', l: 'Productivo' },
    ],
    impact: 'El cliente opera todo su ecosistema Google desde el móvil, sin tocar una hoja de cálculo',
  },
];

const Projects = () => {
  const [open, setOpen] = useState(null);
  const active = open !== null ? PROJECTS[open] : null;

  return (
    <section id="projects" className="relative py-24 px-5">
      <div className="max-w-6xl mx-auto">
        {/* Encabezado */}
        <div className="reveal mb-12 max-w-2xl">
          <div className="sec-label mb-4">projects</div>
          <h2 className="display text-white mb-4" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)' }}>
            Trabajo <span className="grad-acid">real</span>
          </h2>
          <p className="txt-dim text-[15px] leading-relaxed">
            Seis sistemas construidos y desplegados. Cada uno resuelve un problema concreto
            con métricas verificables.
          </p>
        </div>

        {/* Grid de tarjetas tipo CV */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROJECTS.map((p, i) => (
            <button
              key={i}
              onClick={() => setOpen(i)}
              className="reveal card-hover card-accent surface overflow-hidden text-left group flex flex-col"
              style={{ transitionDelay: `${i * 55}ms` }}
              aria-label={`Ver detalle de ${p.title}`}
            >
              {/* Imagen */}
              <div className="relative h-40 img-wrap">
                <img src={p.img} alt={p.title} loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#110e1a] via-[#110e1a]/25 to-transparent" />
                <span className="absolute top-3 left-3 text-[9.5px] mono font-bold uppercase tracking-[0.12em] px-2 py-1 rounded-md bg-[#07060b]/80 border border-[#a855f7]/30 text-[#c4a2fd]">
                  {p.cat}
                </span>
              </div>

              {/* Cuerpo */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-white font-bold text-[14.5px] tracking-tight leading-tight mb-1">
                  {p.title}
                </h3>
                <p className="txt-mute text-[11.5px] mb-3.5 leading-snug">{p.sub}</p>

                {/* Métricas */}
                <div className="flex flex-wrap gap-x-4 gap-y-2 mb-4">
                  {p.metrics.map((m, j) => (
                    <div key={j}>
                      <div className="text-[13px] font-black text-[#c8ff2e] tracking-tight leading-none">
                        {m.v}
                      </div>
                      <div className="text-[9px] txt-mute uppercase tracking-wider mt-1">{m.l}</div>
                    </div>
                  ))}
                </div>

                {/* Stack chips */}
                <div className="flex flex-wrap gap-1 mt-auto mb-3">
                  {p.tech.slice(0, 4).map((t, j) => (
                    <span key={j} className="chip text-[9.5px] py-0.5 px-2">
                      {t}
                    </span>
                  ))}
                  {p.tech.length > 4 && (
                    <span className="chip text-[9.5px] py-0.5 px-2 text-[#c4a2fd]">
                      +{p.tech.length - 4}
                    </span>
                  )}
                </div>

                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#c4a2fd] group-hover:text-[#c8ff2e] transition-colors">
                  Ver detalle <Ic n="arrowRight" s={12} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ── Modal de detalle ── */}
      {active && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#07060b]/85 backdrop-blur-sm"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Detalle de ${active.title}`}
        >
          <div
            className="surface max-w-3xl w-full max-h-[88vh] overflow-y-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cabecera con imagen */}
            <div className="relative h-44 img-wrap">
              <img src={active.img} alt={active.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#110e1a] via-[#110e1a]/50 to-transparent" />
              <button
                onClick={() => setOpen(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#07060b]/80 border border-white/12 flex items-center justify-center txt-dim hover:text-white hover:border-[#a855f7]/45 transition-all"
                aria-label="Cerrar detalle"
              >
                <Ic n="x" s={16} />
              </button>
              <div className="absolute bottom-4 left-5 right-5">
                <span className="text-[9.5px] mono font-bold uppercase tracking-[0.12em] text-[#c4a2fd]">
                  {active.cat}
                </span>
                <h3 className="text-white font-black text-xl tracking-tight leading-tight mt-1">
                  {active.title}
                </h3>
                <p className="txt-dim text-[12px] mt-0.5">{active.sub}</p>
              </div>
            </div>

            <div className="p-6">
              {/* Métricas */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                {active.metrics.map((m, j) => (
                  <div key={j} className="surface-soft px-3 py-2.5 text-center">
                    <div className="text-[15px] font-black text-[#c8ff2e] tracking-tight">{m.v}</div>
                    <div className="text-[9.5px] txt-mute uppercase tracking-wider mt-1">{m.l}</div>
                  </div>
                ))}
              </div>

              <p className="txt-dim text-[13px] leading-relaxed mb-5">{active.desc}</p>

              <h4 className="text-white font-bold text-[12.5px] mb-2.5 tracking-tight">
                Detalle técnico
              </h4>
              <ul className="space-y-2 mb-5">
                {active.steps.map((s, j) => (
                  <li key={j} className="flex items-start gap-2.5">
                    <span className="mt-[6px] w-1 h-1 rounded-full bg-[#a855f7] flex-shrink-0" />
                    <span className="txt-dim text-[12.5px] leading-relaxed">{s}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {active.tech.map((t, j) => (
                  <span key={j} className="chip text-[10.5px] py-1 px-2.5">
                    {t}
                  </span>
                ))}
              </div>

              <div className="surface-soft p-4 border-l-2 border-l-[#c8ff2e]/50">
                <p className="text-[12px] text-white/85 leading-relaxed italic">{active.impact}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
