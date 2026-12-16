import { getGeneros, getLibros, graphqlRequest } from './graphqlApi';
import { respuestaJson } from '../../test/renderWithProviders';

describe('graphqlApi', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  it('graphqlRequest hace POST a /graphql con query y variables', async () => {
    global.fetch.mockResolvedValue(respuestaJson({ data: { ok: true } }));
    const data = await graphqlRequest('{ ok }', { a: 1 });
    expect(data).toEqual({ ok: true });
    const [url, opciones] = global.fetch.mock.calls[0];
    expect(url).toBe('/graphql');
    expect(opciones.method).toBe('POST');
    expect(JSON.parse(opciones.body)).toEqual({ query: '{ ok }', variables: { a: 1 } });
  });

  it('getGeneros devuelve la lista de géneros', async () => {
    global.fetch.mockResolvedValue(respuestaJson({ data: { generos: [{ nombre: 'Novela', totalLibros: 12 }] } }));
    await expect(getGeneros()).resolves.toEqual([{ nombre: 'Novela', totalLibros: 12 }]);
  });

  it('getLibros envía el género y el límite de 10', async () => {
    global.fetch.mockResolvedValue(respuestaJson({ data: { libros: [] } }));
    await getLibros('Novela');
    const { variables } = JSON.parse(global.fetch.mock.calls[0][1].body);
    expect(variables).toEqual({ genero: 'Novela', limite: 10 });
  });

  it('getLibros sin género envía null (todos los géneros)', async () => {
    global.fetch.mockResolvedValue(respuestaJson({ data: { libros: [] } }));
    await getLibros('');
    const { variables } = JSON.parse(global.fetch.mock.calls[0][1].body);
    expect(variables.genero).toBeNull();
  });

  it('lanza el primer error que reporta GraphQL', async () => {
    global.fetch.mockResolvedValue(respuestaJson({ errors: [{ message: 'Campo inválido' }] }));
    await expect(graphqlRequest('{ x }')).rejects.toThrow('Campo inválido');
  });

  it('lanza un error cuando el servidor responde con estado de error', async () => {
    global.fetch.mockResolvedValue({ ok: false, status: 502, json: async () => null });
    await expect(graphqlRequest('{ x }')).rejects.toThrow('Error 502');
  });

  it('lanza un error cuando la respuesta no es JSON', async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => {
        throw new Error('no json');
      },
    });
    await expect(graphqlRequest('{ x }')).rejects.toThrow('Error 200');
  });
});
