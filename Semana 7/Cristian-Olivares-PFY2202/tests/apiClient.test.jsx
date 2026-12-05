import { describe, expect, it, jest } from '@jest/globals';
import { http, HttpResponse, delay } from 'msw';
import { server } from './setup';
import {
  ApiError,
  getJson,
  invalidarCache,
  leerCacheFresca,
  leerCacheObsoleta,
} from '../src/services/apiClient';

describe('cliente REST', () => {
  it('consulta JSON, reutiliza la caché y permite forzar una nueva petición', async () => {
    let llamadas = 0;
    server.use(http.get('http://localhost/api/prueba-cache', () => {
      llamadas += 1;
      return HttpResponse.json({ version: llamadas });
    }));

    const primera = await getJson('/api/prueba-cache');
    const desdeCache = await getJson('/api/prueba-cache');
    const forzada = await getJson('/api/prueba-cache', { forzar: true });

    expect(primera).toEqual({ version: 1 });
    expect(desdeCache).toBe(primera);
    expect(forzada).toEqual({ version: 2 });
    expect(llamadas).toBe(2);
  });

  it('comparte solicitudes en vuelo e invalida la caché manteniendo su respaldo', async () => {
    let llamadas = 0;
    server.use(http.get('http://localhost/api/prueba-concurrente', async () => {
      llamadas += 1;
      await delay(20);
      return HttpResponse.json({ ok: true });
    }));

    const [primera, segunda] = await Promise.all([
      getJson('/api/prueba-concurrente'),
      getJson('/api/prueba-concurrente'),
    ]);
    expect(primera).toBe(segunda);
    expect(llamadas).toBe(1);
    expect(leerCacheFresca('/api/prueba-concurrente')).toEqual({ ok: true });

    invalidarCache();
    expect(leerCacheFresca('/api/prueba-concurrente')).toBeUndefined();
    expect(leerCacheObsoleta('/api/prueba-concurrente')).toEqual({ ok: true });
  });

  it('convierte respuestas HTTP fallidas y JSON inválido en ApiError tipados', async () => {
    server.use(
      http.get('http://localhost/api/prueba-http', () =>
        HttpResponse.json({ message: 'Sin autorización' }, { status: 401 })),
      http.get('http://localhost/api/prueba-json', () =>
        new HttpResponse('no es json', { headers: { 'Content-Type': 'application/json' } })),
    );

    await expect(getJson('/api/prueba-http')).rejects.toBeInstanceOf(ApiError);
    await expect(getJson('/api/prueba-http', { forzar: true })).rejects.toMatchObject({
      name: 'ApiError',
      tipo: 'http',
      status: 401,
      message: 'Sin autorización',
    });
    await expect(getJson('/api/prueba-json')).rejects.toBeInstanceOf(ApiError);
    await expect(getJson('/api/prueba-json', { forzar: true })).rejects.toMatchObject({
      name: 'ApiError',
      tipo: 'respuesta',
    });
    expect(ApiError).toBeDefined();
  });

  it('traduce fallos de red y elimina la solicitud compartida luego de fallar', async () => {
    const fetchRechazado = jest.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('fallo'));
    await expect(getJson('/api/prueba-red')).rejects.toMatchObject({
      tipo: 'red',
      message: 'No fue posible conectar con el servidor',
    });
    fetchRechazado.mockRestore();
    server.use(http.get('http://localhost/api/prueba-red', () => HttpResponse.json({ recuperado: true })));
    await expect(getJson('/api/prueba-red')).resolves.toEqual({ recuperado: true });
  });

  it('usa la caché obsoleta como respaldo y la renueva tras invalidarla', async () => {
    let llamadas = 0;
    server.use(http.get('http://localhost/api/prueba-respaldo', () => {
      llamadas += 1;
      return HttpResponse.json({ llamada: llamadas });
    }));

    await getJson('/api/prueba-respaldo');
    expect(leerCacheObsoleta('/api/prueba-respaldo')).toEqual({ llamada: 1 });
    invalidarCache();
    expect(await getJson('/api/prueba-respaldo')).toEqual({ llamada: 2 });
  });
});
