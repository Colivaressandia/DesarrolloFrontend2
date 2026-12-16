import { crearStore, store as storeGlobal } from './index';
import { fetchResumen } from './resumenSlice';
import { fetchUsuarioDetalle, fetchUsuarios, limpiarDetalle } from './usuariosSlice';
import { fetchGeneros, fetchLibros, seleccionarGenero } from './librosSlice';
import * as rest from '../services/restApi';
import * as gql from '../services/graphqlApi';
import { generos, libroConPrestamo, resumen, usuarioDetalle, usuarioLista } from '../../test/fixtures';

jest.mock('../services/restApi');
jest.mock('../services/graphqlApi');

afterEach(() => jest.resetAllMocks());

describe('store', () => {
  it('exporta un store global con los tres slices', () => {
    expect(Object.keys(storeGlobal.getState())).toEqual(['resumen', 'usuarios', 'libros']);
  });
});

describe('resumenSlice', () => {
  it('guarda el resumen al cargar correctamente', async () => {
    rest.getResumen.mockResolvedValue(resumen);
    const store = crearStore();
    const promesa = store.dispatch(fetchResumen());
    expect(store.getState().resumen.estado).toBe('loading');
    await promesa;
    expect(store.getState().resumen).toMatchObject({ estado: 'succeeded', datos: resumen });
  });

  it('guarda el error si falla', async () => {
    rest.getResumen.mockRejectedValue(new Error('caído'));
    const store = crearStore();
    await store.dispatch(fetchResumen());
    expect(store.getState().resumen).toMatchObject({ estado: 'failed', error: 'caído' });
  });
});

describe('usuariosSlice', () => {
  it('carga la lista de usuarios', async () => {
    rest.getUsuarios.mockResolvedValue([usuarioLista]);
    const store = crearStore();
    await store.dispatch(fetchUsuarios());
    expect(store.getState().usuarios.lista).toEqual([usuarioLista]);
    expect(store.getState().usuarios.estadoLista).toBe('succeeded');
  });

  it('registra el error de la lista', async () => {
    rest.getUsuarios.mockRejectedValue(new Error('fallo lista'));
    const store = crearStore();
    await store.dispatch(fetchUsuarios());
    expect(store.getState().usuarios).toMatchObject({ estadoLista: 'failed', errorLista: 'fallo lista' });
  });

  it('carga y limpia el detalle de un usuario', async () => {
    rest.getUsuario.mockResolvedValue(usuarioDetalle);
    const store = crearStore();
    const promesa = store.dispatch(fetchUsuarioDetalle('U01'));
    expect(store.getState().usuarios.estadoDetalle).toBe('loading');
    await promesa;
    expect(store.getState().usuarios.detalle).toEqual(usuarioDetalle);
    store.dispatch(limpiarDetalle());
    expect(store.getState().usuarios).toMatchObject({ detalle: null, estadoDetalle: 'idle' });
  });

  it('registra el error del detalle', async () => {
    rest.getUsuario.mockRejectedValue(new Error('Usuario no encontrado'));
    const store = crearStore();
    await store.dispatch(fetchUsuarioDetalle('X'));
    expect(store.getState().usuarios).toMatchObject({
      estadoDetalle: 'failed',
      errorDetalle: 'Usuario no encontrado',
    });
  });
});

describe('librosSlice', () => {
  it('carga los géneros', async () => {
    gql.getGeneros.mockResolvedValue(generos);
    const store = crearStore();
    await store.dispatch(fetchGeneros());
    expect(store.getState().libros).toMatchObject({ estadoGeneros: 'succeeded', generos });
  });

  it('registra el error al cargar géneros', async () => {
    gql.getGeneros.mockRejectedValue(new Error('sin géneros'));
    const store = crearStore();
    await store.dispatch(fetchGeneros());
    expect(store.getState().libros).toMatchObject({ estadoGeneros: 'failed', errorGeneros: 'sin géneros' });
  });

  it('selecciona un género y carga sus libros', async () => {
    gql.getLibros.mockResolvedValue([libroConPrestamo]);
    const store = crearStore();
    store.dispatch(seleccionarGenero('Novela'));
    await store.dispatch(fetchLibros('Novela'));
    expect(gql.getLibros).toHaveBeenCalledWith('Novela');
    expect(store.getState().libros).toMatchObject({
      generoSeleccionado: 'Novela',
      estadoLibros: 'succeeded',
      libros: [libroConPrestamo],
    });
  });

  it('registra el error al cargar libros', async () => {
    gql.getLibros.mockRejectedValue(new Error('sin libros'));
    const store = crearStore();
    await store.dispatch(fetchLibros(''));
    expect(store.getState().libros).toMatchObject({ estadoLibros: 'failed', errorLibros: 'sin libros' });
  });

  it('ignora una respuesta antigua si hay una solicitud más reciente', async () => {
    let resolverPrimera;
    gql.getLibros
      .mockImplementationOnce(() => new Promise((res) => { resolverPrimera = res; }))
      .mockResolvedValueOnce([{ ...libroConPrestamo, id: 'NUEVO' }]);
    const store = crearStore();
    const primera = store.dispatch(fetchLibros('Novela'));
    await store.dispatch(fetchLibros('Poesía'));
    resolverPrimera([{ ...libroConPrestamo, id: 'VIEJO' }]);
    await primera;
    expect(store.getState().libros.libros.map((l) => l.id)).toEqual(['NUEVO']);
  });

  it('ignora un error antiguo si hay una solicitud más reciente', async () => {
    let rechazarPrimera;
    gql.getLibros
      .mockImplementationOnce(() => new Promise((_, rej) => { rechazarPrimera = rej; }))
      .mockResolvedValueOnce([libroConPrestamo]);
    const store = crearStore();
    const primera = store.dispatch(fetchLibros('Novela'));
    await store.dispatch(fetchLibros('Poesía'));
    rechazarPrimera(new Error('tarde'));
    await primera;
    expect(store.getState().libros.estadoLibros).toBe('succeeded');
  });
});
