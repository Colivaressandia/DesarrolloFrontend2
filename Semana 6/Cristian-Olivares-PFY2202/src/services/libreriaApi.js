const BASE_URL = import.meta.env?.BASE_URL ?? '/';
const RUTA_BASE = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`;

export const URL_DESTINOS = `${RUTA_BASE}api/destinos`;
export const urlDestino = (slug) => `${RUTA_BASE}api/destinos/${encodeURIComponent(slug)}`;
