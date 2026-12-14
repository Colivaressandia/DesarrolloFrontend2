import { capitalize, categoryLabel, formatDuration } from './format';

describe('formatDuration', () => {
  it('muestra los minutos cuando dura menos de una hora', () => {
    expect(formatDuration(45)).toBe('45 min');
  });

  it('muestra horas exactas sin minutos', () => {
    expect(formatDuration(120)).toBe('2 h');
  });

  it('muestra horas y minutos cuando corresponde', () => {
    expect(formatDuration(75)).toBe('1 h 15 min');
  });
});

describe('capitalize', () => {
  it('deja la primera letra en mayúscula', () => {
    expect(capitalize('cardio')).toBe('Cardio');
  });

  it('devuelve texto vacío si no recibe valor', () => {
    expect(capitalize('')).toBe('');
    expect(capitalize(undefined)).toBe('');
  });
});

describe('categoryLabel', () => {
  it('capitaliza las categorías normales', () => {
    expect(categoryLabel('fuerza')).toBe('Fuerza');
  });

  it('usa mayúsculas completas para las siglas', () => {
    expect(categoryLabel('hiit')).toBe('HIIT');
  });
});
