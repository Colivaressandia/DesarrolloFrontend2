import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { rest } from 'msw';
import { server } from '../mocks/server';
import { renderWithProviders } from '../testUtils';
import WorkoutList from './WorkoutList';

describe('WorkoutList', () => {
  it('muestra un mensaje de carga y luego los entrenamientos de la API REST', async () => {
    renderWithProviders(<WorkoutList />);

    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamientos');
    expect(await screen.findAllByTestId('workout-card')).toHaveLength(6);
    expect(screen.getByRole('heading', { name: 'Yoga matutino' })).toBeInTheDocument();
  });

  it('filtra los entrenamientos por categoría y vuelve a mostrar todos', async () => {
    const user = userEvent.setup();
    renderWithProviders(<WorkoutList />);
    await screen.findAllByTestId('workout-card');

    await user.click(screen.getByRole('button', { name: 'Fuerza' }));
    expect(screen.getAllByTestId('workout-card')).toHaveLength(2);
    expect(screen.queryByRole('heading', { name: 'Yoga matutino' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Todos' }));
    expect(screen.getAllByTestId('workout-card')).toHaveLength(6);
  });

  it('informa cuando no hay entrenamientos', async () => {
    server.use(rest.get('*/api/workouts', (req, res, ctx) => res(ctx.json([]))));
    renderWithProviders(<WorkoutList />);

    expect(await screen.findByText('No hay entrenamientos para mostrar.')).toBeInTheDocument();
  });

  it('muestra un error cuando la API falla y permite reintentar', async () => {
    const user = userEvent.setup();
    server.use(rest.get('*/api/workouts', (req, res, ctx) => res.once(ctx.status(500))));
    renderWithProviders(<WorkoutList />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No se pudo obtener la lista de entrenamientos'
    );

    await user.click(screen.getByRole('button', { name: 'Reintentar' }));

    expect(await screen.findAllByTestId('workout-card')).toHaveLength(6);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
