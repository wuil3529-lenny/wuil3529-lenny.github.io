/* ══════════════════════════════════════════════════════════════════════════════
   HeroSwitcher — Selector flotante para alternar entre Versión A y Versión B
   Fijo en pantalla, visible siempre, con indicador de versión activa.
   ══════════════════════════════════════════════════════════════════════════════ */
import useRoute from '../hooks/useRoute.js';

const OPTIONS = [
  { id: 'hero-a', label: 'A', title: 'Cinematográfico Elegante' },
  { id: 'hero-b', label: 'B', title: 'Espectáculo Total' },
];

const HeroSwitcher = () => {
  const { route, go } = useRoute();

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-1 p-1.5 rounded-full border border-[#a855f7]/30 bg-[#0c0a13]/90 backdrop-blur-xl shadow-[0_12px_40px_-12px_rgba(168,85,247,0.7)]">
        <span className="px-3 text-[10px] mono font-bold uppercase tracking-[0.14em] text-[#5f5870]">
          Cabecera
        </span>
        {OPTIONS.map((o) => {
          const active = route === o.id;
          return (
            <button
              key={o.id}
              onClick={() => go(o.id)}
              title={o.title}
              aria-pressed={active}
              className={`px-4 py-2 rounded-full text-[12px] font-bold transition-all duration-300 ${
                active
                  ? 'bg-gradient-to-r from-[#c4a2fd] to-[#7c3aed] text-[#0a0710] shadow-[0_6px_20px_-6px_rgba(168,85,247,0.9)]'
                  : 'text-[#9a93a8] hover:text-[#c4a2fd] hover:bg-white/[0.04]'
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default HeroSwitcher;
