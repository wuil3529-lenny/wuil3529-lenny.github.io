/* ══════════════════════════════════════════════════════════════════════════════
   Nav — Barra fija con indicador de sección activa y menú móvil
   Links actualizados al blueprint Hamza Structure · Violet Identity.
   El correo del CTA "Contratar" se lee desde src/config.js (VITE_CONTACT_EMAIL).
   ══════════════════════════════════════════════════════════════════════════════ */
import { useState, useEffect } from 'react';
import Ic from './Ic.jsx';
import { CONTACT_MAILTO } from '../config.js';

const LINKS = [
  { id: 'about', label: 'Sobre mí' },
  { id: 'experience', label: 'Experiencia' },
  { id: 'projects', label: 'Proyectos' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contacto' },
];

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Indicador de sección activa
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'nav-solid py-2.5' : 'py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 flex items-center justify-between">
        {/* Marca */}
        <a href="#hero" className="flex items-center gap-3 group" aria-label="Inicio">
          <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-white/12 group-hover:border-[#a855f7]/50 transition-colors">
            <img
              src="./img/zoro_icon.webp"
              alt=""
              className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity"
            />
          </div>
          <div className="leading-none">
            <div className="text-[13px] font-bold text-white tracking-tight">
              wuilfredo<span className="acid">.</span>cortez
            </div>
            <div className="text-[9px] txt-mute mono tracking-[0.14em] mt-1 uppercase">
              AI Engineer
            </div>
          </div>
        </a>

        {/* Links desktop */}
        <div className="hidden md:flex items-center gap-1">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`relative px-3.5 py-2 text-[12px] font-semibold tracking-wide transition-colors rounded-lg ${
                active === l.id ? 'text-[#c8ff2e]' : 'txt-dim hover:text-white'
              }`}
            >
              {l.label}
              {active === l.id && (
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#c8ff2e]" />
              )}
            </a>
          ))}
        </div>

        {/* CTA + móvil */}
        <div className="flex items-center gap-2">
          <a
            href={CONTACT_MAILTO}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#c8ff2e] text-[#08090a] text-[12px] font-bold hover:bg-[#d9ff5c] transition-colors"
          >
            <Ic n="mail" s={13} /> Contratar
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className="md:hidden p-2 txt-dim hover:text-white transition-colors"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
          >
            <Ic n={open ? 'x' : 'menu'} s={20} />
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="nav-solid border-t border-white/6 px-5 py-3">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm font-medium txt-dim hover:text-[#c8ff2e] border-b border-white/5 last:border-0 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href={CONTACT_MAILTO}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#c8ff2e] text-[#08090a] text-sm font-bold"
          >
            <Ic n="mail" s={14} /> Contratar
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
