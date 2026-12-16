import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../test/renderWithProviders';
import { generos, libroConPrestamo, resumen, usuarioDetalle, usuarioLista } from '../test/fixtures';
import * as rest from './services/restApi';
import * as gql from './services/graphqlApi';
import App from './App';

jest.mock('./services/restApi');
jest.mock('./services/graphqlApi');

beforeEach(() => {
  rest.getResumen.mockResolvedValue(resumen);
  rest.getUsuarios.mockResolvedValue([usuarioLista]);
  rest.getUsuario.mockResolvedValue(usuarioDetalle);
  gql.getGeneros.mockResolvedValue(generos);
  gql.getLibros.mockResolvedValue([libroConPrestamo]);
});
afterEach(() => jest.resetAllMocks());

describe('App (React Router)', () => {
  it('muestra la página de inicio en la ruta raíz sin login', async () => {
    renderWithProviders(<App />);
    expect(screen.getByRole('heading', { name: 'Lecturas para Todos', level: 1 })).toBeInTheDocument();
    expect(await screen.findByTestId('stat-usuarios')).toBeInTheDocument();
  });

  it('navega entre inicio, usuarios, detalle y catálogo', async () => {
    renderWithProviders(<App />);
    await userEvent.click(screen.getByTestId('nav-usuarios'));
    expect(await screen.findByRole('heading', { name: /usuarios y libros prestados/i })).toBeInTheDocument();

    await userEvent.click(await screen.findByTestId('ver-detalle'));
    expect(await screen.findByTestId('detalle-nombre')).toHaveTextContent('Camila Rojas');

    await userEvent.click(screen.getByTestId('nav-catalogo'));
    expect(await screen.findByRole('heading', { name: /catálogo por género/i })).toBeInTheDocument();
    expect(await screen.findByTestId('libro-card')).toBeInTheDocument();

    await userEvent.click(screen.getByTestId('nav-inicio'));
    expect(await screen.findByTestId('stat-libros')).toBeInTheDocument();
  });

  it('muestra la página 404 en rutas desconocidas', () => {
    renderWithProviders(<App />, { route: '/no-existe' });
    expect(screen.getByTestId('pagina-404')).toBeInTheDocument();
  });
});
