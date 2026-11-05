/* ══════════════════════════════════════════════════════════════════════════════
   About — Tarjeta de perfil + 4 pilares + datos rápidos
   Sección "Sobre mí" del blueprint Hamza Structure · Violet Identity.
   ══════════════════════════════════════════════════════════════════════════════ */
import Ic from './Ic.jsx';

const PILLARS = [
  {
    ic: 'layers',
    title: 'Full-Cycle AI Engineer',
    desc: 'Dominio completo del pipeline: datos → arquitectura → entrenamiento → evaluación → despliegue → automatización.',
  },
  {
    ic: 'workflow',
    title: 'Arquitecto Multi-Agente',
    desc: 'Diseño de flotas autónomas con LangGraph, orquestadores centrales y subagentes efímeros con memoria persistente.',
  },
  {
    ic: 'target',
    title: 'Troubleshooting Senior',
    desc: 'Resolución causal documentada: concurrencia, anti-scraping, discrepancias de resolución, túneles y dependencias.',
  },
  {
    ic: 'zap',
    title: 'Infraestructura Real',
    desc: 'Docker, FastAPI, Cloudflare Tunnels y agentes con memoria conversacional operando en producción 24/7.',
  },
];

const FACTS = [
  { l: 'Disponibilidad', v: 'Inmediata', c: 'text-[#c8ff2e]' },
  { l: 'Modalidad', v: 'Remoto global', c: 'text-[#4de8d0]' },
  { l: 'Especialidad', v: 'IA + Agentes', c: 'text-[#a78bfa]' },
  { l: 'Idiomas', v: 'ES nativo · EN', c: 'text-[#ffb347]' },
];

const About = () => (
  <section id="about" className="relative py-24 px-5">
    <div className="max-w-6xl mx-auto">
      {/* Encabezado */}
      <div className="reveal mb-14 max-w-2xl">
        <div className="sec-label mb-4">about</div>
        <h2 className="display text-white mb-4" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)' }}>
          Sobre <span className="grad-acid">mí</span>
        </h2>
        <p className="txt-dim text-[15px] leading-relaxed">
          Ingeniero de IA con base matemática sólida y experiencia práctica comprobada.
          Construyo sistemas que van desde redes neuronales optimizadas hasta flotas de
          agentes autónomos en producción.
        </p>
      </div>

      <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8 items-start">
        {/* Tarjeta de perfil */}
        <div className="reveal reveal-l">
          <div className="surface overflow-hidden">
            <div className="relative h-32 img-wrap">
              <img src="./img/hero_bg.webp" alt="" loading="lazy" />
            </div>

            <div className="px-6 pb-6 -mt-10 relative">
              <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-[#110e1a] mb-4">
                <img
                  src="./img/zoro_icon.webp"
                  alt="Wuilfredo Cortez"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <h3 className="text-white font-bold text-xl tracking-tight mb-0.5">Wuilfredo Cortez</h3>
              <p className="text-[#c4a2fd] text-[12.5px] font-semibold mb-3">
                AI Engineer · Multi-Agent Architect
              </p>

              <p className="txt-dim text-[13px] leading-relaxed mb-4">
                Ingeniero de IA con base matemática sólida y experiencia práctica comprobada.
                Construyo sistemas que van desde redes neuronales optimizadas hasta flotas
                de agentes autónomos en producción, con gobernanza Zero-Trust y MLOps.
              </p>

              <div className="flex items-center gap-1.5 txt-mute text-[11px] mono">
                <Ic n="mapPin" s={12} /> Los Teques, Miranda · Venezuela
              </div>
            </div>
          </div>

          {/* Datos rápidos */}
          <div className="grid grid-cols-2 gap-2.5 mt-2.5">
            {FACTS.map((f, i) => (
              <div key={i} className="surface-soft px-4 py-3">
                <p className="txt-mute text-[10px] uppercase tracking-wider mb-1">{f.l}</p>
                <p className={`font-bold text-[12.5px] ${f.c}`}>{f.v}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pilares */}
        <div className="space-y-3">
          {PILLARS.map((p, i) => (
            <div
              key={i}
              className="reveal reveal-r card-hover card-accent surface flex items-start gap-4 p-5"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="w-10 h-10 rounded-xl bg-[#a855f7]/[0.09] border border-[#a855f7]/25 flex items-center justify-center flex-shrink-0 text-[#c4a2fd]">
                <Ic n={p.ic} s={17} />
              </div>
              <div>
                <h4 className="text-white font-bold text-[13.5px] mb-1 tracking-tight">{p.title}</h4>
                <p className="txt-dim text-[12.5px] leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}

          {/* Nota de filosofía */}
          <div className="reveal surface-soft p-5 border-l-2 border-l-[#a855f7]/50">
            <p className="text-[12.5px] text-white/80 leading-relaxed italic">
              «Data &gt; Architecture. La calidad de los datos y la resolución causal de problemas
              superan siempre a la complejidad del modelo.»
            </p>
            <p className="txt-mute text-[10.5px] mono mt-2">— principio de trabajo</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
