/**
 * Integración frontend ↔ backend mock: la app real (React + Redux + Router) consume
 * el backend real (Express: REST + GraphQL) sin mocks de servicios. Solo se adapta
 * `fetch` para enviar las peticiones a la app Express en memoria.
 */
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import request from 'supertest';
import { renderWithProviders } from './renderWithProviders';
import App from '../src/App';

const { crearApp } = require('../server/app');

const backend = crearApp();

beforeEach(() => {
  global.fetch = async (url, opciones = {}) => {
    const metodo = (opciones.method || 'GET').toLowerCase();
    let peticion = request(backend)[metodo](url);
    if (opciones.body) peticion = peticion.set('Content-Type', 'application/json').send(opciones.body);
    const res = await peticion;
    return { ok: res.status < 400, status: res.status, json: async () => res.body };
  };
});

describe('Integración completa frontend + backend mock', () => {
  it('inicio: muestra el resumen entregado por la API REST', async () => {
    renderWithProviders(<App />);
    expect(await screen.findByTestId('stat-usuarios')).toHaveTextContent('12');
    expect(screen.getByTestId('stat-libros')).toHaveTextContent('55');
    expect(screen.getByTestId('stat-prestadas')).toHaveTextContent('24');
    expect(screen.getByTestId('stat-disponibles')).toHaveTextContent('155');
  });

  it('usuarios: lista 12 usuarios y entra al historial de uno', async () => {
    renderWithProviders(<App />, { route: '/usuarios' });
    const tarjetas = await screen.findAllByTestId('usuario-card');
    expect(tarjetas).toHaveLength(12);
    expect(within(tarjetas[0]).getByRole('heading', { name: 'Camila Rojas' })).toBeInTheDocument();
    expect(within(tarjetas[0]).getAllByTestId('prestamo-activo')).toHaveLength(2);

    await userEvent.click(within(tarjetas[0]).getByTestId('ver-detalle'));
    expect(await screen.findByTestId('detalle-nombre')).toHaveTextContent('Camila Rojas');
    expect(screen.getAllByTestId('fila-prestamo')).toHaveLength(4);
    expect(screen.getByTestId('detalle-resumen')).toHaveTextContent('2 préstamo(s) vigente(s) · 4 en total');
  });

  it('usuario inexistente muestra el error del servidor', async () => {
    renderWithProviders(<App />, { route: '/usuarios/NOPE' });
    expect(await screen.findByRole('alert')).toHaveTextContent('Usuario no encontrado');
  });

  it('catálogo: "Todos" muestra 6 géneros y nunca más de 10 libros por género', async () => {
    renderWithProviders(<App />, { route: '/catalogo' });
    await waitFor(() => expect(screen.getAllByTestId('grupo-genero')).toHaveLength(6));
    const novela = screen.getAllByTestId('grupo-genero')[0];
    expect(within(novela).getAllByTestId('libro-card')).toHaveLength(10);
    expect(within(novela).getByTestId('contador-genero')).toHaveTextContent('Mostrando 10 de 12 libros');
    screen.getAllByTestId('grupo-genero').forEach((g) => {
      expect(within(g).getAllByTestId('libro-card').length).toBeLessThanOrEqual(10);
    });
  });

  it('catálogo: filtra por género y muestra copias y usuarios', async () => {
    renderWithProviders(<App />, { route: '/catalogo' });
    await userEvent.click(await screen.findByTestId('filtro-poesia'));
    await waitFor(() => expect(screen.getAllByTestId('libro-card')).toHaveLength(7));
    expect(screen.getByTestId('contador-genero')).toHaveTextContent('Mostrando 7 de 7 libros');

    await userEvent.click(screen.getByTestId('filtro-novela'));
    await waitFor(() => expect(screen.getAllByTestId('libro-card')).toHaveLength(10));
    const rayuela = screen.getByRole('heading', { name: 'Rayuela' }).closest('[data-testid="libro-card"]');
    expect(within(rayuela).getByTestId('copias-prestadas')).toHaveTextContent('2');
    expect(within(rayuela).getByTestId('copias-disponibles')).toHaveTextContent('0');
    expect(within(rayuela).getByTestId('libro-disponibilidad')).toHaveTextContent('Sin copias disponibles');
    expect(within(rayuela).getAllByTestId('libro-usuario')).toHaveLength(2);
  });
});
