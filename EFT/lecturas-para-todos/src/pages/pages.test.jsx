import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';
import { renderWithProviders } from '../../test/renderWithProviders';
import {
  generos, libroAgotado, libroConPrestamo, libroSinPrestamos, resumen, usuarioDetalle,
  usuarioLista, usuarioSinPrestamos,
} from '../../test/fixtures';
import * as rest from '../services/restApi';
import * as gql from '../services/graphqlApi';
import InicioPage from './InicioPage';
import UsuariosPage from './UsuariosPage';
import UsuarioDetallePage from './UsuarioDetallePage';
import CatalogoPage from './CatalogoPage';
import NotFoundPage from './NotFoundPage';

jest.mock('../services/restApi');
jest.mock('../services/graphqlApi');

afterEach(() => jest.resetAllMocks());

describe('InicioPage', () => {
  it('muestra el resumen obtenido por REST', async () => {
    rest.getResumen.mockResolvedValue(resumen);
    renderWithProviders(<InicioPage />);
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(await screen.findByTestId('stat-usuarios')).toHaveTextContent('12');
    expect(screen.getByTestId('stat-libros')).toHaveTextContent('55');
    expect(screen.getByTestId('stat-prestadas')).toHaveTextContent('24');
    expect(screen.getByTestId('stat-disponibles')).toHaveTextContent('155');
    expect(screen.getByTestId('cta-usuarios')).toHaveAttribute('href', '/usuarios');
    expect(screen.getByTestId('cta-catalogo')).toHaveAttribute('href', '/catalogo');
  });

  it('permite reintentar cuando falla la carga', async () => {
    rest.getResumen.mockRejectedValueOnce(new Error('sin conexión')).mockResolvedValueOnce(resumen);
    renderWithProviders(<InicioPage />);
    expect(await screen.findByRole('alert')).toHaveTextContent('sin conexión');
    await userEvent.click(screen.getByRole('button', { name: /reintentar/i }));
    expect(await screen.findByTestId('stat-libros')).toBeInTheDocument();
  });
});

describe('UsuariosPage', () => {
  it('lista los usuarios con sus libros prestados', async () => {
    rest.getUsuarios.mockResolvedValue([usuarioLista, usuarioSinPrestamos]);
    renderWithProviders(<UsuariosPage />);
    expect(screen.getByRole('status')).toBeInTheDocument();
    const tarjetas = await screen.findAllByTestId('usuario-card');
    expect(tarjetas).toHaveLength(2);
    expect(within(tarjetas[0]).getByText('La casa de los espíritus')).toBeInTheDocument();
  });

  it('muestra el error y permite reintentar', async () => {
    rest.getUsuarios.mockRejectedValueOnce(new Error('falló')).mockResolvedValueOnce([usuarioLista]);
    renderWithProviders(<UsuariosPage />);
    expect(await screen.findByRole('alert')).toHaveTextContent('falló');
    await userEvent.click(screen.getByRole('button', { name: /reintentar/i }));
    expect(await screen.findByTestId('usuario-card')).toBeInTheDocument();
  });
});

describe('UsuarioDetallePage', () => {
  const rutas = (
    <Routes>
      <Route path="/usuarios/:id" element={<UsuarioDetallePage />} />
      <Route path="/usuarios" element={<p>Listado</p>} />
    </Routes>
  );

  it('muestra el historial de préstamos del usuario', async () => {
    rest.getUsuario.mockResolvedValue(usuarioDetalle);
    renderWithProviders(rutas, { route: '/usuarios/U01' });
    expect(await screen.findByTestId('detalle-nombre')).toHaveTextContent('Camila Rojas');
    expect(rest.getUsuario).toHaveBeenCalledWith('U01');
    expect(screen.getByTestId('detalle-resumen')).toHaveTextContent('1 préstamo(s) vigente(s) · 2 en total');
    expect(screen.getAllByTestId('fila-prestamo')).toHaveLength(2);
  });

  it('muestra un error si el usuario no existe y permite reintentar', async () => {
    rest.getUsuario.mockRejectedValue(new Error('Usuario no encontrado'));
    renderWithProviders(rutas, { route: '/usuarios/NOPE' });
    expect(await screen.findByRole('alert')).toHaveTextContent('Usuario no encontrado');
    await userEvent.click(screen.getByRole('button', { name: /reintentar/i }));
    await waitFor(() => expect(rest.getUsuario).toHaveBeenCalledTimes(2));
  });

  it('el enlace volver regresa al listado', async () => {
    rest.getUsuario.mockResolvedValue(usuarioDetalle);
    renderWithProviders(rutas, { route: '/usuarios/U01' });
    await userEvent.click(await screen.findByTestId('volver-usuarios'));
    expect(screen.getByText('Listado')).toBeInTheDocument();
  });
});

describe('CatalogoPage', () => {
  beforeEach(() => {
    gql.getGeneros.mockResolvedValue(generos);
  });

  it('muestra los libros agrupados por género con su contador', async () => {
    gql.getLibros.mockResolvedValue([libroConPrestamo, libroAgotado, libroSinPrestamos]);
    renderWithProviders(<CatalogoPage />);
    expect(await screen.findAllByTestId('libro-card')).toHaveLength(3);
    expect(gql.getLibros).toHaveBeenCalledWith('');
    const grupos = screen.getAllByTestId('grupo-genero');
    expect(grupos).toHaveLength(2);
    expect(within(grupos[0]).getByTestId('contador-genero')).toHaveTextContent('Mostrando 2 de 12 libros');
    expect(within(grupos[1]).getByTestId('contador-genero')).toHaveTextContent('Mostrando 1 de 9 libros');
  });

  it('filtra por género al presionar un botón de filtro', async () => {
    gql.getLibros.mockResolvedValueOnce([libroConPrestamo, libroSinPrestamos]).mockResolvedValueOnce([libroSinPrestamos]);
    renderWithProviders(<CatalogoPage />);
    await screen.findAllByTestId('libro-card');
    await userEvent.click(await screen.findByTestId('filtro-ciencia-ficcion'));
    await waitFor(() => expect(gql.getLibros).toHaveBeenLastCalledWith('Ciencia Ficción'));
    await waitFor(() => expect(screen.getAllByTestId('libro-card')).toHaveLength(1));
    expect(screen.getByTestId('filtro-ciencia-ficcion')).toHaveAttribute('aria-pressed', 'true');
  });

  it('usa la cantidad mostrada cuando el género no está en la lista de géneros', async () => {
    gql.getLibros.mockResolvedValue([{ ...libroConPrestamo, genero: 'Otro' }]);
    renderWithProviders(<CatalogoPage />);
    expect(await screen.findByTestId('contador-genero')).toHaveTextContent('Mostrando 1 de 1 libros');
  });

  it('informa cuando no hay libros', async () => {
    gql.getLibros.mockResolvedValue([]);
    renderWithProviders(<CatalogoPage />);
    expect(await screen.findByTestId('sin-libros')).toBeInTheDocument();
  });

  it('muestra errores de libros y de géneros con opción de reintento', async () => {
    gql.getGeneros.mockRejectedValueOnce(new Error('falló géneros')).mockResolvedValue(generos);
    gql.getLibros.mockRejectedValueOnce(new Error('falló libros')).mockResolvedValue([libroConPrestamo]);
    renderWithProviders(<CatalogoPage />);
    const alertas = await screen.findAllByRole('alert');
    expect(alertas).toHaveLength(2);
    expect(alertas[0]).toHaveTextContent('falló géneros');
    expect(alertas[1]).toHaveTextContent('falló libros');
    const botones = screen.getAllByRole('button', { name: /reintentar/i });
    await userEvent.click(botones[0]);
    await userEvent.click(screen.getAllByRole('button', { name: /reintentar/i })[0]);
    expect(await screen.findByTestId('libro-card')).toBeInTheDocument();
  });
});

describe('NotFoundPage', () => {
  it('muestra el 404 con enlace al inicio', () => {
    renderWithProviders(<NotFoundPage />);
    expect(screen.getByTestId('pagina-404')).toHaveTextContent('404');
    expect(screen.getByRole('link', { name: /volver al inicio/i })).toHaveAttribute('href', '/');
  });
});
