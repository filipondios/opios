# Notas de versión

## v1.0.7 — 2026-12-28

- La página Bancos muestra el icono del robot (`robot-light.png` / `robot-dark.png` según el tema) bajo el error cuando la biblioteca no está disponible en modo directo.

## v1.0.6 — 2026-12-28

- La app Android comprueba si hay una versión nueva una vez por arranque (sin límite diario ni claves en `localStorage`), de modo que las releases del mismo día se detectan al reabrir la app.

## v1.0.5 — 2026-12-27

- Iconos SVG en el menú de secciones y en los botones principales de Test, Simulacro y Temario.
- Ancho único de 900px para todas las páginas, con la cabecera alineada y la tarjeta de pregunta a todo el ancho; el título del tema se corta con puntos suspensivos si no cabe.
- Botón principal de Test renombrado a «Empezar: estudio diario»; textos de perfil de Simulacro y «Hacer simulacro» en Estadísticas; retirados los botones «Todos los temas» y «Ningún tema» del simulacro.
- Colores de acento en la opción seleccionada del test, en los checks de temas del simulacro y su tick oscuro; el error de biblioteca en modo directo ya no se duplica en el indicador de estado.

## v1.0.4 — 2026-12-27

- Bordes rectangulares en toda la interfaz (tarjetas, botones, controles, gráficos y barras).
- El tick de los temas seleccionados y su borde usan el color de acento de marca.
- Se quita el texto «Las respuestas no se corrigen hasta el final.» de la pantalla de configuración del simulacro.

## v1.0.3 — 2026-12-27

- El aviso de versión nueva solo se muestra en la app nativa de Android; en el navegador de PC ya no aparece.
- Al navegar con teclado o toque por las opciones de una pregunta, la opción seleccionada se desplaza para no quedar tapada por la barra inferior en móvil.

## v1.0.0 — 2026-11-09

Primera versión estable de `opios`.

### Qué incluye

- Aplicación genérica: lee el banco de `OPIOS_PREGUNTAS` (por defecto `./preguntas` si existe y, si no, `./ejemplo`).
- Banco por bloques: `bloque_N/info.json` + `bloque_N/tema_N.json`. Cualquier otro archivo o carpeta se ignora.
- Tests libres con repaso espaciado (cajas 0–6), cupo diario de 15 preguntas nuevas y freno si hay demasiados repasos atrasados.
- Simulacros cronometrados con penalización opcional, reanudación y guardado idempotente.
- Estadísticas: progreso por tema, previsión de repasos, actividad, precisión semanal, racha, tiempo medio y preguntas más falladas.
- Creador de preguntas y gestor de temario por bloques.
- Fiabilidad: `busy_timeout` y `synchronous = NORMAL`, errores cortos en los CLIs, `ETag`/304 en estáticos, cabeceras de seguridad, `POST /api/sesion` transaccional con contadores incrementales, límite de cuerpo en bytes y relectura de la carga si la sesión cruza la medianoche.
- Docker: imagen sin banco y `docker-compose.yml` con el banco montado en solo lectura.
- Sin dependencias externas: solo Bun y SQLite (la app Android añade Capacitor y SQLite WASM).
- Aplicación Android con biblioteca de bancos, importación/exportación `.opios`, copias completas y «deshacer»; APK de release firmado con clave propia y `sha256`.
- Aviso de versión nueva (Android y PC con `OPIOS_AVISO_VERSION`) con notas de la release e instalador verificado; migración guiada de catálogo y bancos con instantánea previa (`bun run migrar`); Docker en modo biblioteca con datos persistentes.

### Requisitos

- Bun 1.4.3 o superior.
