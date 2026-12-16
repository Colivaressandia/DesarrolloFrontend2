const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

/**
 * Convierte una fecha ISO (AAAA-MM-DD) a un texto legible, p. ej. "03 dic 2026".
 * No usa `Date` para evitar diferencias por zona horaria.
 */
export function formatDate(iso) {
  if (typeof iso !== 'string') return '—';
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!match) return '—';
  const [, anio, mes, dia] = match;
  const nombreMes = MESES[Number(mes) - 1];
  if (!nombreMes) return '—';
  return `${dia} ${nombreMes} ${anio}`;
}

/** "Ciencia Ficción" -> "ciencia-ficcion" (para ids y data-testid). */
export function slugify(texto = '') {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Agrupa una lista de libros por género conservando el orden de aparición. */
export function agruparPorGenero(libros = []) {
  const grupos = [];
  libros.forEach((libro) => {
    let grupo = grupos.find((g) => g.genero === libro.genero);
    if (!grupo) {
      grupo = { genero: libro.genero, libros: [] };
      grupos.push(grupo);
    }
    grupo.libros.push(libro);
  });
  return grupos;
}
