import { describe, expect, it } from '@jest/globals';
import { formatoCLP, plural } from '../src/utils/formato';
import { describirError } from '../src/utils/errores';
import { urlDestino, URL_DESTINOS } from '../src/services/libreriaApi';

describe('utilidades de formato', () => {
  it('formatea pesos chilenos sin decimales y pluraliza cantidades', () => {
    expect(formatoCLP(1234)).toMatch(/1\.234/);
    expect(plural(1, 'opción', 'opciones')).toBe('1 opción');
    expect(plural(0, 'opción', 'opciones')).toBe('0 opciones');
  });

  it('construye URL de destinos codificando el slug', () => {
    expect(URL_DESTINOS).toBe('/api/destinos');
    expect(urlDestino('sur de chile')).toBe('/api/destinos/sur%20de%20chile');
  });
});

describe('describirError', () => {
  it.each([
    [{ tipo: 'graphql' }, 'El servicio GraphQL tuvo un problema', true],
    [{ tipo: 'red' }, 'No pudimos conectar con el servidor', true],
    [{ tipo: 'timeout' }, 'El servidor tardó demasiado en responder', true],
    [{ tipo: 'respuesta' }, 'Recibimos una respuesta inesperada', true],
    [{ tipo: 'http', status: 404 }, 'No encontramos lo que buscabas', false],
    [{ tipo: 'http', status: 503 }, 'El servidor tuvo un problema', true],
    [{ tipo: 'http', status: 400 }, 'No pudimos completar la solicitud', false],
    [new Error('inesperado'), 'Ocurrió un error inesperado', true],
  ])('traduce %j en un mensaje y acción apropiados', (error, titulo, reintentable) => {
    expect(describirError(error, 'los vuelos')).toMatchObject({
      titulo,
      detalle: expect.stringContaining('los vuelos'),
      reintentable,
    });
  });
});
