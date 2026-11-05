/* ══════════════════════════════════════════════════════════════════════════════
   Hero — Apertura sobria "Hamza Structure · Violet Identity"
   Nombre + título + pitch + CTAs + redes + ubicación.
   SIN typewriter, SIN terminal viva, SIN glitch. Identidad Violet Edition intacta.
   ══════════════════════════════════════════════════════════════════════════════ */
import Ic from './Ic.jsx';

const STATS = [
  { v: '97.4%', l: 'CNN Accuracy' },
  { v: '94.7%', l: 'Clasificación' },
  { v: '35+', l: 'Workflows n8n' },
  { v: '5', l: 'Agentes en flota' },
];

const SOCIALS = [
  { ic: 'github', href: 'https://github.com/wuil3529-lenny', label: 'GitHub' },
  { ic: 'linkedin', href: 'https://www.linkedin.com/in/wuilfredo-cortez-41b57120b/', label: 'LinkedIn' },
  { ic: 'instagram', href: 'https://www.instagram.com/wuil3529/', label: 'Instagram' },
  { ic: 'whatsapp', href: 'https://wa.me/584128288975', label: 'WhatsApp' },
];

const Hero = () => (
  <section id="hero" className="relative min-h-screen flex items-center pt-28 pb-16 px-5 overflow-hidden">
    {/* Aurora líquida de fondo (sobria) */}
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div className="aurora-blob aurora-a" style={{ width: '46vw', height: '46vw', top: '-12%', left: '-8%' }} />
      <div className="aurora-blob aurora-b" style={{ width: '40vw', height: '40vw', top: '18%', right: '-10%' }} />
      <div className="aurora-blob aurora-c" style={{ width: '34vw', height: '34vw', bottom: '-14%', left: '28%' }} />
    </div>

    <div className="relative z-10 max-w-6xl mx-auto w-full">
      <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
        {/* ── Columna izquierda ── */}
        <div>
          {/* Badge de estado */}
          <div className="anim-fadeUp d1 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#a855f7]/30 bg-[#a855f7]/[0.08] mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7] pulse-dot text-[#a855f7]" />
            <span className="text-[11px] font-bold mono tracking-[0.1em] text-[#c4a2fd] uppercase">
              Disponible para proyectos
            </span>
          </div>

          {/* Nombre */}
          <h1 className="display mb-5" style={{ fontSize: 'clamp(2.8rem, 8vw, 5.8rem)' }}>
            <span className="block text-white">Wuilfredo</span>
            <span className="block grad-flow">Cortez</span>
          </h1>

          {/* Título fijo (reemplaza el typewriter) */}
          <p className="anim-fadeUp d2 text-[15px] md:text-[17px] font-semibold text-white mb-6 tracking-tight">
            AI Engineer <span className="text-[#a855f7]">·</span> Multi-Agent Architect
          </p>

          {/* Pitch de 2 líneas */}
          <p className="anim-fadeUp d3 text-[15px] leading-relaxed txt-dim max-w-xl mb-9">
            Construyo el ciclo completo de IA: desde{' '}
            <span className="text-white font-medium">visión por computadora con YOLO</span> y{' '}
            <span className="text-white font-medium">NLP con Transformers</span>, hasta{' '}
            <span className="text-[#c4a2fd] font-medium">flotas de agentes autónomos</span>{' '}
            desplegadas en producción con Docker, FastAPI y LangGraph.
          </p>

          {/* Stats */}
          <div className="anim-fadeUp d4 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-5 mb-10 max-w-xl">
            {STATS.map((s, i) => (
              <div key={i} className="border-l border-[#a855f7]/25 pl-3.5">
                <div className="text-xl md:text-2xl font-black text-white tracking-tight">{s.v}</div>
                <div className="text-[10px] txt-mute font-medium mt-1 uppercase tracking-wider">{s.l}</div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="anim-fadeUp d5 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-acid">
              Ver proyectos <Ic n="arrowRight" s={15} />
            </a>
            <a href="#contact" className="btn-ghost">
              <Ic n="mail" s={15} /> Hablemos
            </a>
            <div className="flex items-center gap-2 ml-1">
              {SOCIALS.map((s) => (
                <a
                  key={s.ic}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center txt-dim hover:text-[#c4a2fd] hover:border-[#a855f7]/45 transition-all"
                >
                  <Ic n={s.ic} s={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Ubicación */}
          <div className="anim-fadeUp d6 flex items-center gap-2 txt-mute text-[11px] mt-7 mono">
            <Ic n="mapPin" s={12} /> Los Teques, Miranda · Venezuela · Remoto global
          </div>
        </div>

        {/* ── Columna derecha: tarjeta de perfil limpia ── */}
        <div className="anim-fadeUp d3 hidden lg:block">
          <div className="relative">
            <div className="absolute -inset-6 glow-acid opacity-70" aria-hidden="true" />

            <div className="relative surface overflow-hidden">
              {/* Cabecera con imagen */}
              <div className="relative h-36 img-wrap">
                <img src="./img/hero_bg.webp" alt="" loading="eager" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#110e1a] via-[#110e1a]/40 to-transparent" />
              </div>

              <div className="px-6 pb-6 -mt-11 relative">
                <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-[#110e1a] mb-4">
                  <img
                    src="./img/zoro_icon.webp"
                    alt="Wuilfredo Cortez"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>

                <h2 className="text-white font-bold text-lg tracking-tight mb-0.5">Wuilfredo Cortez</h2>
                <p className="text-[#c4a2fd] text-[12px] font-semibold mb-4">
                  AI Engineer · Multi-Agent Architect
                </p>

                <div className="space-y-2.5">
                  {[
                    { ic: 'mapPin', t: 'Los Teques, Miranda · Venezuela' },
                    { ic: 'globe', t: 'Remoto global · Disponibilidad inmediata' },
                    { ic: 'zap', t: 'IA + Agentes autónomos en producción' },
                  ].map((r, i) => (
                    <div key={i} className="flex items-center gap-2.5 txt-dim text-[12px]">
                      <span className="text-[#a855f7]">
                        <Ic n={r.ic} s={13} />
                      </span>
                      {r.t}
                    </div>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-white/6 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c8ff2e] pulse-dot text-[#c8ff2e]" />
                  <span className="text-[11px] mono text-[#c8ff2e] font-semibold">
                    Abierto a oportunidades
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
