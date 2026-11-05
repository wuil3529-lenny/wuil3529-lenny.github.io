/* ══════════════════════════════════════════════════════════════
   Ic — Wrapper de iconos SVG
   Migrado 1:1 del index.html original (778 líneas)
   ══════════════════════════════════════════════════════════════ */
import { SVG } from './Icons.jsx';

const Ic = ({ n, s = 18, cls = '' }) => (
  <span
    className={`inline-flex items-center justify-center flex-shrink-0 ${cls}`}
    style={{ width: s, height: s }}
  >
    {SVG[n]?.(s)}
  </span>
);

export default Ic;
