/* ══════════════════════════════════════════════════════════════════════════════
   HeroB — "ESPECTÁCULO TOTAL"
   Todo lo de la Versión A + partículas reactivas al cursor, glitch en el nombre,
   rejilla deformable, líneas de escaneo y destellos. Movimiento agresivo.
   ══════════════════════════════════════════════════════════════════════════════ */
import { useState, useEffect, useRef, useMemo } from 'react';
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
  { cmd: 'sentry.scan()', res: 'clean' },
];

const Letters = ({ text, base = 0, className = '' }) => (
  <span className={className} aria-label={text}>
    {text.split('').map((ch, i) => (
      <span
        key={i}
        className="letter"
        style={{ animationDelay: `${base + i * 0.045}s` }}
        aria-hidden="true"
      >
        {ch === ' ' ? '\u00A0' : ch}
      </span>
    ))}
  </span>
);

const HeroB = () => {
  const glowRef = useMouseGlow();
  const [txt, setTxt] = useState('');
  const [line, setLine] = useState(0);
  const [flash, setFlash] = useState(false);
  const st = useRef({ wi: 0, ci: 0, del: false });

  /* Partículas reactivas al cursor */
  const pts = useMemo(
    () =>
      Array.from({ length: 46 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        s: Math.random() * 2.6 + 0.8,
        delay: Math.random() * 6,
        dur: Math.random() * 8 + 7,
        c: i % 5 === 0 ? '#c8ff2e' : i % 5 === 1 ? '#4de8d0' : i % 5 === 2 ? '#c4a2fd' : i % 5 === 3 ? '#a855f7' : '#ffffff',
        o: Math.random() * 0.35 + 0.12,
      })),
    []
  );

  /* Typewriter de roles */
  useEffect(() => {
    let timer;
    const tick = () => {
      const { wi, ci, del } = st.current;
      const word = ROLES[wi];

      if (!del && ci < word.length) {
        setTxt(word.slice(0, ci + 1));
        st.current.ci++;
        timer = setTimeout(tick, 52);
      } else if (!del && ci === word.length) {
        st.current.del = true;
        timer = setTimeout(tick, 1700);
      } else if (del && ci > 0) {
        setTxt(word.slice(0, ci - 1));
        st.current.ci--;
        timer = setTimeout(tick, 22);
      } else {
        st.current.del = false;
        st.current.wi = (wi + 1) % ROLES.length;
        timer = setTimeout(tick, 260);
      }
    };
    timer = setTimeout(tick, 800);
    return () => clearTimeout(timer);
  }, []);

  /* Terminal viva */
  useEffect(() => {
    const id = setInterval(() => {
      setLine((n) => (n + 1) % (TERMINAL_LINES.length + 1));
    }, 1200);
    return () => clearInterval(id);
  }, []);

  /* Destellos periódicos */
  useEffect(() => {
    const id = setInterval(() => {
      setFlash(true);
      setTimeout(() => setFlash(false), 420);
    }, 5200);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="hero"
      ref={glowRef}
      className="mouse-glow relative min-h-screen flex items-center pt-28 pb-16 px-5 overflow-hidden"
    >
      {/* ── Fondo: aurora + rejilla deformable + partículas + scanlines ── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="aurora-blob aurora-a" style={{ width: '52vw', height: '52vw', top: '-16%', left: '-12%' }} />
        <div className="aurora-blob aurora-b" style={{ width: '46vw', height: '46vw', top: '12%', right: '-14%' }} />
        <div className="aurora-blob aurora-c" style={{ width: '40vw', height: '40vw', bottom: '-18%', left: '24%' }} />

        {/* Rejilla deformable */}
        <div className="absolute inset-0 grid-bg grid-drift opacity-90" />

        {/* Partículas reactivas */}
        {pts.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.s,
              height: p.s,
              background: p.c,
              opacity: p.o,
              boxShadow: `0 0 ${p.s * 4}px ${p.c}`,
              animation: `floatY ${p.dur}s ${p.delay}s ease-in-out infinite`,
            }}
          />
        ))}

        {/* Líneas de escaneo */}
        <div className="scanline" style={{ animationDuration: '6s' }} />
        <div className="scanline" style={{ animationDuration: '9s', animationDelay: '2s', opacity: 0.5 }} />

        {/* Destello */}
        <div
          className="absolute inset-0 bg-[#a855f7] transition-opacity duration-300"
          style={{ opacity: flash ? 0.07 : 0 }}
        />

        <div className="grain" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
          {/* ── Columna izquierda ── */}
          <div>
            {/* Badge de estado */}
            <div className="anim-fadeUp d1 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#a855f7]/40 bg-[#a855f7]/[0.1] mb-8 shadow-[0_0_24px_-6px_rgba(168,85,247,0.7)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c8ff2e] pulse-dot text-[#c8ff2e]" />
              <span className="text-[11px] font-bold mono tracking-[0.1em] text-[#c4a2fd] uppercase">
                Disponible para proyectos
              </span>
            </div>

            {/* Nombre gigante con glitch */}
            <h1 className="display mb-6" style={{ fontSize: 'clamp(3rem, 8.5vw, 6.2rem)' }}>
              <span className="block text-white">
                <Letters text="Wuilfredo" base={0.12} />
              </span>
              <span
                className="block grad-flow glitch-wrap"
                data-text="Cortez"
              >
                <Letters text="Cortez" base={0.55} />
              </span>
            </h1>

            {/* Typewriter */}
            <div className="anim-fadeUp d3 flex items-center gap-2.5 mb-7 h-9">
              <span className="text-[13px] mono text-[#c8ff2e]">$</span>
              <span className="text-[15px] md:text-base font-semibold text-white">
                {txt}
                <span className="anim-blink text-[#c8ff2e] ml-0.5">▌</span>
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
                <div key={i} className="border-l border-[#a855f7]/35 pl-3.5">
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
                    className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center txt-dim hover:text-[#c8ff2e] hover:border-[#c8ff2e]/50 hover:shadow-[0_0_18px_-4px_rgba(200,255,46,0.6)] transition-all"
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
              <div className="absolute -inset-6 glow-violet opacity-90" />

              <div className="relative surface overflow-hidden border-[#a855f7]/25 shadow-[0_0_60px_-20px_rgba(168,85,247,0.8)]">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-white/[0.015]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-2 text-[10px] mono txt-mute">agent_flightdeck.py</span>
                  <span className="ml-auto text-[9px] mono text-[#c8ff2e] anim-blink">●REC</span>
                </div>

                <div className="relative img-wrap" style={{ height: '230px' }}>
                  <img
                    src="./img/hero_bg.webp"
                    alt="Entorno de trabajo de IA"
                    loading="eager"
                    fetchPriority="high"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07060b]/70 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#07060b]/85 border border-[#c8ff2e]/40 backdrop-blur">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c8ff2e] pulse-dot text-[#c8ff2e]" />
                    <span className="text-[9px] font-bold mono text-[#c8ff2e] uppercase tracking-wider">
                      online
                    </span>
                  </div>
                </div>

                <div className="p-4 mono text-[10.5px] leading-relaxed space-y-1.5 min-h-[128px]">
                  {TERMINAL_LINES.slice(0, line).map((l, i) => (
                    <div key={i} className="flex gap-2 anim-fadeUp" style={{ animationDuration: '0.35s' }}>
                      <span className="text-[#c8ff2e]">›</span>
                      <span className="txt-dim">{l.cmd}</span>
                      <span className="text-[#4de8d0] ml-auto">{l.res}</span>
                    </div>
                  ))}
                  {line < TERMINAL_LINES.length && (
                    <div className="flex gap-2">
                      <span className="text-[#c8ff2e]">›</span>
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

export default HeroB;
