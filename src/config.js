/* ══════════════════════════════════════════════════════════════════════════════
   config.js — Configuración central del portafolio
   Parametriza los datos de contacto para que NO queden "quemados" en el código
   fuente público (mitigación del hallazgo del Gate de Ciberseguridad de Robin).

   El correo se inyecta en tiempo de build desde la variable de entorno
   VITE_CONTACT_EMAIL (definida en .env.local, que está en .gitignore).
   Si la variable no existe, se usa un fallback seguro para no romper el build.
   ══════════════════════════════════════════════════════════════════════════════ */

const RAW_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || '';

/** Correo de contacto público (visible para el visitante, no versionado en el código). */
export const CONTACT_EMAIL = RAW_EMAIL;

/** Enlace de Gmail compose listo para usar en los CTAs. */
export const CONTACT_MAILTO = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  CONTACT_EMAIL
)}`;

/** Enlace mailto clásico (fallback para clientes de correo nativos). */
export const CONTACT_MAILTO_NATIVE = `mailto:${CONTACT_EMAIL}`;

export default {
  CONTACT_EMAIL,
  CONTACT_MAILTO,
  CONTACT_MAILTO_NATIVE,
};
