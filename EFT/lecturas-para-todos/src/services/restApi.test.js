import { getResumen, getUsuario, getUsuarios } from './restApi';
import { respuestaJson } from '../../test/renderWithProviders';

describe('restApi', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  it('getResumen consulta /api/resumen', async () => {
    global.fetch.mockResolvedValue(respuestaJson({ totalUsuarios: 12 }));
    await expect(getResumen()).resolves.toEqual({ totalUsuarios: 12 });
    expect(global.fetch).toHaveBeenCalledWith('/api/resumen', expect.any(Object));
  });

  it('getUsuarios consulta /api/usuarios', async () => {
    global.fetch.mockResolvedValue(respuestaJson([{ id: 'U01' }]));
    await expect(getUsuarios()).resolves.toEqual([{ id: 'U01' }]);
    expect(global.fetch.mock.calls[0][0]).toBe('/api/usuarios');
  });

  it('getUsuario consulta /api/usuarios/:id', async () => {
    global.fetch.mockResolvedValue(respuestaJson({ id: 'U01' }));
    await getUsuario('U01');
    expect(global.fetch.mock.calls[0][0]).toBe('/api/usuarios/U01');
  });

  it('usa el mensaje de error que entrega el servidor', async () => {
    global.fetch.mockResolvedValue(respuestaJson({ error: 'Usuario no encontrado' }, { ok: false, status: 404 }));
    await expect(getUsuario('X')).rejects.toThrow('Usuario no encontrado');
  });

  it('usa un mensaje genérico cuando el error no trae JSON', async () => {
    global.fetch.mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => {
        throw new Error('no json');
      },
    });
    await expect(getUsuarios()).rejects.toThrow('Error 500');
  });

  it('usa un mensaje genérico cuando el JSON de error no trae "error"', async () => {
    global.fetch.mockResolvedValue(respuestaJson({}, { ok: false, status: 503 }));
    await expect(getUsuarios()).rejects.toThrow('Error 503');
  });
});
