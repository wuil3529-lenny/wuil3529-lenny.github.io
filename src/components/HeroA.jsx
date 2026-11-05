/* ══════════════════════════════════════════════════════════════════════════════
   HeroA — "CINEMATOGRÁFICO ELEGANTE"
   Apertura de película: revelado letra por letra, aurora líquida, grano de cine,
   halo que sigue al ratón y terminal viva. Movimiento sobrio y controlado.
   ══════════════════════════════════════════════════════════════════════════════ */
import { useState, useEffect, useRef } from 'react';
import Ic from './Ic.jsx';
import useMouseGlow from '../hooks/useMouseGlow.js';

const ROLES = [
  'Agentes Autónomos',
  'Sistemas RAG',
  'Computer Vision · YOLO',
  'Arquitecturas Multi-Agente',
  'Automatización con IA',
];

const STATS = [
  { v: '97.4%', l: 'CNN Accuracy' },
  { v: '94.7%', l: 'Clasificación' },
  { v: '35+', l: 'Workflows n8n' },
  { v: '5', l: 'Agentes en flota' },
];

const TERMINAL_LINES = [
  { cmd: 'orquestador.init()', res: 'ok' },
  { cmd: 'subagentes.spawn(5)', res: 'ok' },
  { cmd: 'memoria.vector.load()', res: 'ok' },
  { cmd: 'flota.status()', res: 'online' },
];

/* Divide un texto en letras animadas con retardo escalonado */
const Letters = ({ text, base = 0, className = '' }) => (
  <span className={className} aria-label={text}>
    {text.split('').map((ch, i) => (
      <span
        key={i}
        className="letter"
        style={{ animationDelay: `${base + i * 0.055}s` }}
        aria-hidden="true"
      >
        {ch === ' ' ? '\u00A0' : ch}
      </span>
    ))}
  </span>
);

const HeroA = () => {
  const glowRef = useMouseGlow();
  const [txt, setTxt] = useState('');
  const [line, setLine] = useState(0);
  const st = useRef({ wi: 0, ci: 0, del: false });

  /* Typewriter de roles */
  useEffect(() => {
    let timer;
    const tick = () => {
      const { wi, ci, del } = st.current;
      const word = ROLES[wi];

      if (!del && ci < word.length) {
        setTxt(word.slice(0, ci + 1));
        st.current.ci++;
        timer = setTimeout(tick, 62);
      } else if (!del && ci === word.length) {
        st.current.del = true;
        timer = setTimeout(tick, 2100);
      } else if (del && ci > 0) {
        setTxt(word.slice(0, ci - 1));
        st.current.ci--;
        timer = setTimeout(tick, 28);
      } else {
        st.current.del = false;
        st.current.wi = (wi + 1) % ROLES.length;
        timer = setTimeout(tick, 320);
      }
    };
    timer = setTimeout(tick, 900);
    return () => clearTimeout(timer);
  }, []);

  /* Terminal viva: revela líneas en bucle */
  useEffect(() => {
    const id = setInterval(() => {
      setLine((n) => (n + 1) % (TERMINAL_LINES.length + 1));
    }, 1600);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="hero"
      ref={glowRef}
      className="mouse-glow relative min-h-screen flex items-center pt-28 pb-16 px-5 overflow-hidden"
    >
      {/* ── Aurora líquida de fondo ── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="aurora-blob aurora-a" style={{ width: '46vw', height: '46vw', top: '-12%', left: '-8%' }} />
        <div className="aurora-blob aurora-b" style={{ width: '40vw', height: '40vw', top: '18%', right: '-10%' }} />
        <div className="aurora-blob aurora-c" style={{ width: '34vw', height: '34vw', bottom: '-14%', left: '28%' }} />
        <div className="grain" />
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

            {/* Nombre gigante con revelado letra por letra */}
            <h1 className="display mb-6" style={{ fontSize: 'clamp(3rem, 8.5vw, 6.2rem)' }}>
              <span className="block text-white">
                <Letters text="Wuilfredo" base={0.15} />
              </span>
              <span className="block grad-flow">
                <Letters text="Cortez" base={0.62} />
              </span>
            </h1>

            {/* Typewriter */}
            <div className="anim-fadeUp d3 flex items-center gap-2.5 mb-7 h-9">
              <span className="text-[13px] mono txt-mute">$</span>
              <span className="text-[15px] md:text-base font-semibold text-white">
                {txt}
                <span className="anim-blink text-[#a855f7] ml-0.5">▌</span>
              </span>
            </div>

            {/* Pitch */}
            <p className="anim-fadeUp d4 text-[15px] leading-relaxed txt-dim max-w-xl mb-9">
              Ingeniero de IA y arquitecto de sistemas multi-agente. Construyo el ciclo
              completo: desde <span className="text-white font-medium">visión por computadora con YOLO</span> y{' '}
              <span className="text-white font-medium">NLP con Transformers</span>, hasta{' '}
              <span className="text-[#c4a2fd] font-medium">flotas de agentes autónomos</span> desplegadas
              en producción con Docker, FastAPI y LangGraph.
            </p>

            {/* Stats */}
            <div className="anim-fadeUp d5 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-5 mb-10 max-w-xl">
              {STATS.map((s, i) => (
                <div key={i} className="border-l border-[#a855f7]/25 pl-3.5">
                  <div className="text-xl md:text-2xl font-black text-white tracking-tight">{s.v}</div>
                  <div className="text-[10px] txt-mute font-medium mt-1 uppercase tracking-wider">{s.l}</div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="anim-fadeUp d6 flex flex-wrap items-center gap-3">
              <a href="#proyectos" className="btn-acid">
                Ver proyectos <Ic n="arrowRight" s={15} />
              </a>
              <a href="#contacto" className="btn-ghost">
                <Ic n="mail" s={15} /> Hablemos
              </a>
              <div className="flex items-center gap-2 ml-1">
                {[
                  { ic: 'github', href: 'https://github.com/wuil3529-lenny', label: 'GitHub' },
                  { ic: 'linkedin', href: 'https://www.linkedin.com/in/wuilfredo-cortez-41b57120b/', label: 'LinkedIn' },
                  { ic: 'instagram', href: 'https://www.instagram.com/wuil3529/', label: 'Instagram' },
                ].map((s) => (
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
            <div className="anim-fadeUp d7 flex items-center gap-2 txt-mute text-[11px] mt-7 mono">
              <Ic n="mapPin" s={12} /> Los Teques, Miranda · Venezuela · Remoto global
            </div>
          </div>

          {/* ── Columna derecha: panel vivo ── */}
          <div className="anim-fadeUp d3 hidden lg:block">
            <div className="relative">
              {/* Halo */}
              <div className="absolute -inset-6 glow-acid opacity-80" />

              {/* Tarjeta principal */}
              <div className="relative surface overflow-hidden">
                {/* Barra de ventana tipo terminal */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-white/[0.015]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-2 text-[10px] mono txt-mute">agent_flightdeck.py</span>
                </div>

                {/* Imagen */}
                <div className="relative img-wrap" style={{ height: '230px' }}>
                  <img
                    src="./img/hero_bg.webp"
                    alt="Entorno de trabajo de IA"
                    loading="eager"
                    fetchPriority="high"
                  />
                  <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#07060b]/80 border border-[#a855f7]/35 backdrop-blur">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7] pulse-dot text-[#a855f7]" />
                    <span className="text-[9px] font-bold mono text-[#c4a2fd] uppercase tracking-wider">
                      online
                    </span>
                  </div>
                </div>

                {/* Log de terminal viva */}
                <div className="p-4 mono text-[10.5px] leading-relaxed space-y-1.5 min-h-[104px]">
                  {TERMINAL_LINES.slice(0, line).map((l, i) => (
                    <div key={i} className="flex gap-2 anim-fadeUp" style={{ animationDuration: '0.4s' }}>
                      <span className="text-[#a855f7]">›</span>
                      <span className="txt-dim">{l.cmd}</span>
                      <span className="text-[#4de8d0] ml-auto">{l.res}</span>
                    </div>
                  ))}
                  {line < TERMINAL_LINES.length && (
                    <div className="flex gap-2">
                      <span className="text-[#a855f7]">›</span>
                      <span className="anim-blink text-[#c4a2fd]">▌</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroA;
