import { agruparPorGenero, formatDate, slugify } from './formatDate';

describe('formatDate', () => {
  it('formatea una fecha ISO en español', () => {
    expect(formatDate('2026-12-03')).toBe('03 dic 2026');
    expect(formatDate('2026-01-31')).toBe('31 ene 2026');
  });

  it('devuelve un guion cuando la fecha no es válida', () => {
    expect(formatDate(undefined)).toBe('—');
    expect(formatDate('03/12/2026')).toBe('—');
    expect(formatDate('2026-13-01')).toBe('—');
  });
});

describe('slugify', () => {
  it('quita tildes, espacios y mayúsculas', () => {
    expect(slugify('Ciencia Ficción')).toBe('ciencia-ficcion');
    expect(slugify('Poesía')).toBe('poesia');
  });

  it('tiene un valor por defecto', () => {
    expect(slugify()).toBe('');
  });
});

describe('agruparPorGenero', () => {
  it('agrupa conservando el orden de aparición', () => {
    const grupos = agruparPorGenero([
      { id: 1, genero: 'Novela' },
      { id: 2, genero: 'Poesía' },
      { id: 3, genero: 'Novela' },
    ]);
    expect(grupos.map((g) => g.genero)).toEqual(['Novela', 'Poesía']);
    expect(grupos[0].libros).toHaveLength(2);
  });

  it('devuelve una lista vacía si no hay libros', () => {
    expect(agruparPorGenero()).toEqual([]);
  });
});
