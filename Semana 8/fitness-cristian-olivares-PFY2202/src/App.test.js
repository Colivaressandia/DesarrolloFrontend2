import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

function renderApp(route = '/') {
  return render(
    <MemoryRouter initialEntries={[route]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </MemoryRouter>
  );
}

describe('App (flujo completo)', () => {
  it('permite ir de la lista al detalle, agregar al plan y verlo en "Mi plan"', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(await screen.findByRole('link', { name: 'Ver detalle de Ciclismo indoor' }));
    expect(await screen.findByRole('heading', { name: 'Ciclismo indoor' })).toBeInTheDocument();
    expect(screen.getByTestId('total-calories')).toHaveTextContent('480 kcal');

    await user.click(screen.getByRole('button', { name: 'Agregar a mi plan' }));
    expect(screen.getByTestId('plan-count')).toHaveTextContent('1');

    await user.click(screen.getByRole('link', { name: /Mi plan/ }));
    expect(screen.getByRole('heading', { name: 'Mi plan de entrenamiento' })).toBeInTheDocument();
    expect(screen.getByText('Ciclismo indoor')).toBeInTheDocument();
    expect(screen.getByTestId('summary-calories')).toHaveTextContent('480 kcal');
  });

  it('muestra la página de error para rutas desconocidas', () => {
    renderApp('/ruta-inexistente');

    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
  });
});
