import { raw } from "./html.js";

/* Iconos SVG decorativos: heredan color y trazo de CSS, no aportan información al lector de pantalla. */
const TRAZOS = {
    lista: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/>',
    cronometro: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 2h6M12 2v3"/>',
    barras: '<path d="M3 20h18M6 20v-6M12 20V6M18 20v-9"/>',
    lapiz: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/>',
    libro: '<path d="M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2Z"/><path d="M12 6v14"/>',
    caja: '<rect x="3" y="4" width="18" height="5"/><path d="M5 9v11h14V9M10 13h4"/>',
    calendario: '<rect x="3" y="5" width="18" height="16"/><path d="M8 3v4M16 3v4M3 10h18M9 15l2 2 4-4"/>',
    infinito: '<path d="M8 8a4 4 0 1 0 0 8c2.5 0 3.5-8 6-8a4 4 0 1 1 0 8c-2.5 0-3.5-8-6-8Z"/>',
    volver: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    play: '<path d="m8 5 11 7-11 7V5Z"/>',
    examen: '<rect x="5" y="4" width="14" height="17"/><path d="M9 4V2h6v2M9 10h6M9 14h6M9 18h4"/>',
    rapido: '<path d="M13 2 5 13h6l-1 9 9-12h-6V2Z"/>',
    objetivo: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12h.01"/>',
    mas: '<path d="M12 5v14M5 12h14"/>',
};

export const icono = (nombre) => raw(`<svg aria-hidden="true" viewBox="0 0 24 24">${TRAZOS[nombre]}</svg>`);
