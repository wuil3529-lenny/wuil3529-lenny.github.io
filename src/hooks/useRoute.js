/* ══════════════════════════════════════════════════════════════════════════════
   useRoute — Enrutador mínimo por hash (sin dependencias)
   Rutas soportadas: #/hero-a (Cinematográfico) · #/hero-b (Espectáculo)
   Cualquier otra ruta cae en 'hero-a' por defecto.
   ══════════════════════════════════════════════════════════════════════════════ */
import { useEffect, useState } from 'react';

const VALID = ['hero-a', 'hero-b'];

const parse = () => {
  const raw = (window.location.hash || '').replace(/^#\/?/, '').trim();
  return VALID.includes(raw) ? raw : 'hero-a';
};

const useRoute = () => {
  const [route, setRoute] = useState(parse);

  useEffect(() => {
    const onHash = () => setRoute(parse());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const go = (r) => {
    if (!VALID.includes(r)) return;
    window.location.hash = `#/${r}`;
  };

  return { route, go };
};

export default useRoute;
