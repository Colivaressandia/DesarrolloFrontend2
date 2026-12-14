import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';
import { graphql } from 'msw';
import { server } from '../mocks/server';
import { renderWithProviders } from '../testUtils';
import WorkoutDetail from './WorkoutDetail';

function renderDetail(id) {
  return renderWithProviders(
    <Routes>
      <Route path="/workouts/:id" element={<WorkoutDetail />} />
    </Routes>,
    { route: `/workouts/${id}` }
  );
}

describe('WorkoutDetail', () => {
  it('muestra los datos REST y los ejercicios obtenidos por GraphQL', async () => {
    renderDetail('1');

    expect(screen.getByRole('status')).toHaveTextContent('Cargando detalle');
    expect(await screen.findByRole('heading', { name: 'Carrera de resistencia' })).toBeInTheDocument();
    expect(screen.getByText('45 min')).toBeInTheDocument();
    expect(screen.getAllByTestId('exercise-row')).toHaveLength(4);

    const row = screen.getByRole('row', { name: /Intervalos de velocidad/ });
    expect(within(row).getByText('4')).toBeInTheDocument();
    expect(within(row).getByText('5')).toBeInTheDocument();
    expect(within(row).getByText('120 kcal')).toBeInTheDocument();
    expect(screen.getByTestId('total-calories')).toHaveTextContent('550 kcal');
  });

  it('agrega el entrenamiento al plan y permite quitarlo', async () => {
    const user = userEvent.setup();
    renderDetail('2');
    await screen.findByRole('heading', { name: 'Press y remo con mancuernas' });

    await user.click(screen.getByRole('button', { name: 'Agregar a mi plan' }));
    expect(screen.getByRole('status')).toHaveTextContent('Este entrenamiento está en tu plan.');

    await user.click(screen.getByRole('button', { name: 'Quitar de mi plan' }));
    expect(screen.getByRole('button', { name: 'Agregar a mi plan' })).toBeInTheDocument();
  });

  it('muestra un error cuando el entrenamiento no existe', async () => {
    renderDetail('999');

    expect(await screen.findByRole('alert')).toHaveTextContent('Entrenamiento no encontrado');
    expect(screen.getByRole('link', { name: 'Volver a entrenamientos' })).toHaveAttribute('href', '/');
  });

  it('muestra un error cuando falla la API GraphQL', async () => {
    server.use(
      graphql.query('WorkoutDetail', (req, res, ctx) =>
        res(ctx.errors([{ message: 'Servicio no disponible' }]))
      )
    );
    renderDetail('1');

    expect(await screen.findByRole('alert')).toHaveTextContent('Servicio no disponible');
  });
});
