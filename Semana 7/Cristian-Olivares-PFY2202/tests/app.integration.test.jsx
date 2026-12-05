import { describe, expect, it } from '@jest/globals';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AppRoutes from '../src/routes/AppRoutes';
import { renderConProveedores } from './test-utils';
import Simulador from '../src/pages/Simulador';
import MainLayout from '../src/layouts/MainLayout';
import NotFound from '../src/pages/NotFound';
import { fijarModo } from '../src/mocks/config';

describe('flujos de la aplicación', () => {
  it('presenta un error REST y permite reintentar con una nueva respuesta MSW', async () => {
    fijarModo('error500');
    renderConProveedores(<AppRoutes />);

    expect(await screen.findByRole('alert')).toHaveTextContent('El servidor tuvo un problema');
    fijarModo('normal');
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findByRole('heading', { name: 'Santiago' })).toBeInTheDocument();
  });

  it('carga destinos desde MSW y filtra por nombre o país', async () => {
    renderConProveedores(<AppRoutes />);

    expect(screen.getByRole('status')).toHaveTextContent('Cargando destinos');
    expect(await screen.findByRole('heading', { name: 'Santiago' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Cusco' })).toBeInTheDocument();

    const user = userEvent.setup();
    await user.type(screen.getByRole('searchbox', { name: 'Buscar destino o país' }), 'Perú');
    expect(screen.getByRole('heading', { name: 'Cusco' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Santiago' })).not.toBeInTheDocument();

    await user.clear(screen.getByRole('searchbox', { name: 'Buscar destino o país' }));
    await user.type(screen.getByRole('searchbox', { name: 'Buscar destino o país' }), 'sin coincidencias');
    expect(screen.getByText('Ningún destino coincide con tu búsqueda.')).toBeInTheDocument();
  });

  it('carga los datos REST y las opciones GraphQL del destino', async () => {
    renderConProveedores(<AppRoutes />, { ruta: '/destinos/santiago' });

    expect(await screen.findByRole('heading', { name: 'Santiago' })).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: /Vuelos/ })).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: /Hoteles/ })).toBeInTheDocument();
  });

  it('permite cambiar el modo del servidor desde el simulador', async () => {
    fijarModo('normal');
    renderConProveedores(<Simulador />);
    const user = userEvent.setup();

    expect(screen.getByRole('status')).toHaveTextContent('Modo activo: Funcionamiento normal');
    await user.click(screen.getByRole('radio', { name: /Error 500 del servidor/ }));
    expect(screen.getByRole('status')).toHaveTextContent('Modo activo: Error 500 del servidor');
    expect(screen.getByRole('radio', { name: /Error 500 del servidor/ })).toBeChecked();
    fijarModo('normal');
  });

  it('muestra la ruta no encontrada y su enlace de retorno', () => {
    renderConProveedores(<NotFound />);

    expect(screen.getByRole('heading', { name: '404: página no encontrada' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver a los destinos' })).toHaveAttribute('href', '/');
    expect(document.title).toBe('Página no encontrada | Rutas del Mundo');
  });

  it('informa si el servicio mock no pudo iniciarse', () => {
    renderConProveedores(<MainLayout errorInicioMock><div>Contenido</div></MainLayout>);

    expect(screen.getByRole('alert')).toHaveTextContent('No pudimos iniciar el servicio mock');
  });
});
