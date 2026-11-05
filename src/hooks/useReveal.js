/* ══════════════════════════════════════════════════════════════════
   useReveal — Hook de scroll-reveal con IntersectionObserver
   Añade la clase 'is-visible' cuando el elemento entra al viewport.
   ══════════════════════════════════════════════════════════════════ */
import { useEffect } from 'react';

const useReveal = () => {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    // Si el navegador no soporta IntersectionObserver, mostrar todo
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
};

export default useReveal;
