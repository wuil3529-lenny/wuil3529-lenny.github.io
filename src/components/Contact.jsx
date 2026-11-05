/* ══════════════════════════════════════════════════════════════════════════════
   Contact — CTA final, canales y servicios
   Sección "#contact" del blueprint Hamza Structure · Violet Identity.
   El correo de contacto se lee desde src/config.js (VITE_CONTACT_EMAIL),
   nunca queda escrito en el código fuente público.
   ══════════════════════════════════════════════════════════════════════════════ */
import Ic from './Ic.jsx';
import { CONTACT_MAILTO } from '../config.js';

const CHANNELS = [
  { ic: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/wuilfredo-cortez-41b57120b/', c: 'text-[#4de8d0]' },
  { ic: 'github', label: 'GitHub', href: 'https://github.com/wuil3529-lenny', c: 'text-[#a78bfa]' },
  { ic: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/wuil3529/', c: 'text-[#ffb347]' },
  { ic: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/584128288975', c: 'text-[#c8ff2e]' },
];

const SERVICES = [
  'Sistemas multi-agente autónomos con LangGraph',
  'Arquitecturas RAG con bases vectoriales',
  'Visión por computadora en tiempo real (YOLO)',
  'Modelos de NLP y Transformers en español',
  'APIs backend con FastAPI y Docker',
  'Automatizaciones con n8n y agentes de IA',
];

const Contact = () => (
  <section id="contact" className="relative py-24 px-5">
    <div className="max-w-5xl mx-auto">
      {/* Encabezado */}
      <div className="reveal text-center mb-12">
        <div className="sec-label mb-4 justify-center">contact</div>
        <h2 className="display text-white mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.4rem)' }}>
          ¿Construimos algo <span className="grad-acid">grande</span>?
        </h2>
        <p className="txt-dim text-[15px] max-w-lg mx-auto leading-relaxed">
          Disponible para proyectos freelance y posiciones remotas. Si el problema
          involucra IA, agentes o automatización, puedo resolverlo.
        </p>
      </div>

      {/* Banner CTA */}
      <div className="reveal surface overflow-hidden mb-4 relative">
        <div className="absolute inset-0 dots-bg opacity-40" />
        <div className="absolute -top-20 -right-20 w-72 h-72 glow-acid opacity-80" />
        <div className="relative p-7 md:p-9 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl md:text-2xl font-black text-white tracking-tight mb-2">
              Hablemos de tu proyecto
            </h3>
            <div className="flex items-center gap-2 text-[12.5px]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c8ff2e] pulse-dot text-[#c8ff2e]" />
              <span className="text-[#c8ff2e] font-semibold">Disponible ahora</span>
              <span className="txt-mute">· Remoto global</span>
            </div>
          </div>
          <a
            href={CONTACT_MAILTO}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-acid flex-shrink-0"
          >
            <Ic n="mail" s={15} /> Escribir ahora
          </a>
        </div>
      </div>

      {/* Canales */}
      <div className="reveal grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
        {CHANNELS.map((ch, i) => (
          <a
            key={i}
            href={ch.href}
            target="_blank"
            rel="noopener noreferrer"
            className="card-hover surface flex flex-col items-center gap-2 py-5 group"
          >
            <Ic n={ch.ic} s={21} cls={`${ch.c} opacity-80 group-hover:opacity-100 transition-opacity`} />
            <span className="txt-dim text-[11.5px] font-semibold group-hover:text-white transition-colors">
              {ch.label}
            </span>
          </a>
        ))}
      </div>

      {/* Servicios */}
      <div className="reveal grid sm:grid-cols-2 gap-2.5">
        {SERVICES.map((s, i) => (
          <div
            key={i}
            className="flex items-center gap-3 px-4 py-3 rounded-xl surface-soft hover:border-[#a855f7]/30 transition-colors"
          >
            <div className="w-5 h-5 rounded-md bg-[#a855f7]/10 border border-[#a855f7]/25 flex items-center justify-center flex-shrink-0">
              <Ic n="check" s={11} cls="text-[#c4a2fd]" />
            </div>
            <span className="txt-dim text-[12.5px] font-medium">{s}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-16 pt-7 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="txt-mute text-[11px] mono">© 2026 · Wuilfredo Cortez · AI Engineer</p>
        <p className="txt-mute text-[11px] flex items-center gap-1.5">
          Construido con <Ic n="sparkles" s={11} cls="text-[#a855f7]/70" /> por la Tripulación IA
        </p>
      </div>
    </div>
  </section>
);

export default Contact;
