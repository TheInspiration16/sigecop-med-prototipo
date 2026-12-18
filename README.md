# SIGECOP-MED — Prototipo semifuncional
Prototipo web (HTML/CSS/JS, sin dependencias) del Sistema Integral de Gestión de Capacitaciones y Evaluación por Competencias.

**Funciones:** login por roles (RR. HH. / Colaborador), empleados, capacitaciones, evaluación con calificación automática y límite de 3 intentos, motor de compatibilidad ponderada, reporte exportable a CSV.

**Ejecutar:** abrir `index.html` en el navegador (o activar GitHub Pages).
**Usuarios demo:** `admin / admin123` · `operario / op123`

## Estructura
- `js/data.js` datos simulados · `js/evaluacion.js` calificación · `js/compatibilidad.js` motor · `js/app.js` interfaz
- Flujo Git: `main` (protegida) ← `develop` ← ramas de trabajo (`feature/...`) mediante Pull Request.
