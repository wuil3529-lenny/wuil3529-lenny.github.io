# Remediación de Seguridad — SEC-026-01

**Ticket:** TKT-SEC-20261026183756
**Proyecto:** `portafolio_wuil` (Portafolio profesional Wuilfredo Cortez)
**Responsable:** Subagente_Desarrollo
**Fecha de ejecución:** 2026-10-26
**Origen:** Auditoría TKT-SEC-20261026184000 (`reporte_026.md`, hallazgo SEC-026-01)

---

## 1. Hallazgos mitigados

| ID | Paquete | Versión vulnerable | CVE / GHSA | Severidad | Estado |
|----|---------|--------------------|------------|-----------|--------|
| SEC-026-01.a | `vite` | 5.4.21 (<=6.4.3) | GHSA-fx2h-pf6j-xcff (CVSS 7.5, CWE-22/CWE-200) — bypass de `server.fs.deny` en rutas alternativas de Windows | HIGH | ✅ MITIGADO |
| SEC-026-01.b | `vite` | 5.4.21 | GHSA-4w7w-66w2-5vf9 — path traversal en `.map` de dependencias optimizadas | HIGH | ✅ MITIGADO |
| SEC-026-01.c | `vite` | 5.4.21 | GHSA-v6wh-96g9-6wx3 — NTLMv2 hash disclosure vía UNC en `launch-editor` | HIGH | ✅ MITIGADO |
| SEC-026-01.d | `esbuild` | 0.21.5 (<=0.24.2) | GHSA-67mh-4wv8-2f99 (CVSS 5.3, CWE-346) — cualquier sitio web puede enviar peticiones al dev server y leer la respuesta | MODERATE | ✅ MITIGADO |

**Clasificación original:** dev-only. `vite` y `esbuild` no se incluían en el bundle de producción (`dist/`), por lo que el artefacto desplegado no heredaba los CVEs. El riesgo se materializaba solo al exponer `vite dev` / `vite preview` a la red.

---

## 2. Cambios aplicados en `package.json`

```diff
-  "version": "2.0.0",
+  "version": "2.0.1",

   "devDependencies": {
-    "@vitejs/plugin-react": "^4.3.4",
+    "@vitejs/plugin-react": "^5.2.0",
     "autoprefixer": "^10.4.20",
-    "postcss": "^8.4.49",
+    "esbuild": "^0.28.2",
+    "postcss": "^8.5.6",
     "tailwindcss": "^3.4.17",
-    "vite": "^5.4.11"
+    "vite": "^7.3.7"
   }
```

### Justificación de versiones elegidas
- **`vite` 7.3.7** (última estable de la rama 7.x): cumple el requisito `>=6.4.3` y arrastra `esbuild ^0.27.0 || ^0.28.0`, resolviendo el CVE de esbuild de forma transitiva. Se prefirió 7.x sobre 8.x para minimizar el salto de breaking changes (Vite 8 migra el bundler a Rolldown y exige `@vitejs/plugin-react@6` + peers adicionales `oxc-transform-react`, `@rolldown/plugin-babel`, `babel-plugin-react-compiler`), reduciendo el riesgo de regresión en un portafolio ya en producción.
- **`esbuild` 0.28.2** declarado explícitamente en `devDependencies` para fijar el piso seguro (`>=0.25.x`) y evitar que un futuro `npm install` resuelva una versión vulnerable por hoisting.
- **`@vitejs/plugin-react` 5.2.0**: peer `vite: ^4.2.0 || ^5.0.0 || ^6.0.0 || ^7.0.0 || ^8.0.0` — compatible con Vite 7.
- **`postcss` 8.5.6**: alineado al rango requerido por Vite 7 (`^8.5.6`), evita duplicación de copias en el árbol.

### Nota sobre el método de actualización
`npm install -D vite@latest esbuild@latest` falló con `npm error Cannot read properties of null (reading 'edgesOut')` — bug conocido del resolver de npm 10.8.2 al recalcular el árbol cuando el `package-lock.json` existente referencia versiones que ya no satisfacen los nuevos rangos. Se resolvió declarando los rangos objetivo directamente en `package.json` y ejecutando `npm install`, que regeneró `package-lock.json` de forma consistente.

---

## 3. Verificación post-remediación

### 3.1 Árbol de dependencias resuelto
```
portafolio-wuil@2.0.1
├── @vitejs/plugin-react@5.2.0
│   └── vite@7.3.7 deduped
├── esbuild@0.28.2
└── vite@7.3.7
    └── esbuild@0.28.2 deduped
```

### 3.2 `npm audit` — ANTES
```
esbuild  <=0.24.2
Severity: moderate
esbuild enables any website to send any requests to the development server and read the response
  vite  <=6.4.3
  (2 vulnerabilidades: 1 high, 1 moderate)
```

### 3.3 `npm audit` — DESPUÉS
```json
{
  "vulnerabilities": {},
  "metadata": {
    "vulnerabilities": { "info": 0, "low": 0, "moderate": 0, "high": 0, "critical": 0, "total": 0 },
    "dependencies": { "prod": 6, "dev": 176, "optional": 53, "peer": 0, "peerOptional": 0, "total": 181 }
  }
}
```
**Resultado: `found 0 vulnerabilities`** — 0 vulnerabilidades en los 181 paquetes del árbol.

### 3.4 Regresión de build (`npm run build`)
```
vite v7.3.7 building client environment for production...
✓ 38 modules transformed.
dist/index.html                   5.36 kB │ gzip:  1.81 kB
dist/assets/index-D4P1gZx4.css   24.28 kB │ gzip:  5.60 kB
dist/assets/index-ClESbhpV.js    46.81 kB │ gzip: 13.73 kB
dist/assets/vendor-BKosNFuK.js  141.12 kB │ gzip: 45.34 kB
✓ built in 13.90s
```
Build exitoso, sin warnings ni errores. Los 38 módulos se transformaron correctamente.

### 3.5 Integridad del artefacto `dist/`
- `dist/index.html` (5.36 kB) — referencias relativas preservadas: `src="./assets/index-ClESbhpV.js"`, `href="./assets/vendor-BKosNFuK.js"`, `href="./assets/index-D4P1gZx4.css"`.
- `dist/assets/` — 3 bundles generados (index JS, vendor JS, CSS).
- `dist/img/`, `dist/manifest.webmanifest`, `dist/robots.txt`, `dist/sitemap.xml` — copiados desde `public/` sin alteración.
- `base: './'` de `vite.config.js` sigue funcionando: el despliegue en GitHub Pages (`wuil3529-lenny.github.io`) o subcarpeta no se rompe.
- `manualChunks.vendor` (react + react-dom) sigue aplicándose: `vendor-BKosNFuK.js` = 141.12 kB.
- **Confirmado:** la cadena `esbuild` NO aparece en ningún bundle de `dist/` (0 ocurrencias en `index-ClESbhpV.js`, `vendor-BKosNFuK.js` y `index-D4P1gZx4.css`). El tooling sigue siendo dev-only.

---

## 4. Medidas preventivas y operativas

1. **Prohibición vigente:** NO ejecutar `vite dev` ni `vite preview` con `--host 0.0.0.0` en redes no confiables. Aunque los CVEs están mitigados, el dev server no debe exponerse innecesariamente.
2. **Fijado de piso seguro:** `esbuild` declarado explícitamente en `devDependencies` para impedir regresiones por hoisting.
3. **Recomendación de CI:** añadir `npm audit --audit-level=high` como gate bloqueante en el pipeline de despliegue.
4. **Recomendación de mantenimiento:** evaluar el salto a Vite 8.x + `@vitejs/plugin-react@6` en una ventana dedicada, dado que requiere peers adicionales (Rolldown/oxc) y validación de regresión más profunda.

---

## 5. Respaldo y trazabilidad

- Respaldo del `package.json` original: `/app/Archivos_temporales/desarrollo_portafolio_wuil_package.json.bak`
- Respaldo del `package-lock.json` original: `/app/Archivos_temporales/desarrollo_portafolio_wuil_package-lock.json.bak`
- Rollback: restaurar ambos respaldos y ejecutar `npm install`.

---
**Conexiones:** [[proyectos_desarrollo]]
