import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PLAN_STORAGE_KEY } from '../context/PlanContext';
import { renderWithProviders } from '../testUtils';
import MyPlan from './MyPlan';

const savedPlan = [
  { id: '1', title: 'Carrera de resistencia', duration: 45, category: 'cardio', calories: 550, completed: false },
  { id: '3', title: 'Yoga matutino', duration: 30, category: 'flexibilidad', calories: 155, completed: false },
];

describe('MyPlan', () => {
  it('muestra un mensaje cuando el plan está vacío', () => {
    renderWithProviders(<MyPlan />);

    expect(screen.getByTestId('empty-plan')).toHaveTextContent('Aún no has agregado entrenamientos');
    expect(screen.getByRole('link', { name: 'Explorar entrenamientos' })).toHaveAttribute('href', '/');
  });

  it('lista los entrenamientos guardados con su resumen', () => {
    window.localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(savedPlan));
    renderWithProviders(<MyPlan />);

    expect(screen.getAllByTestId('plan-item')).toHaveLength(2);
    expect(screen.getByTestId('summary-total')).toHaveTextContent('2');
    expect(screen.getByTestId('summary-completed')).toHaveTextContent('0 de 2');
    expect(screen.getByTestId('summary-minutes')).toHaveTextContent('1 h 15 min');
    expect(screen.getByTestId('summary-calories')).toHaveTextContent('705 kcal');
  });

  it('actualiza el resumen al marcar un entrenamiento como completado', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(savedPlan));
    renderWithProviders(<MyPlan />);

    await user.click(screen.getByRole('checkbox', { name: 'Marcar Yoga matutino como completado' }));

    expect(screen.getByTestId('summary-completed')).toHaveTextContent('1 de 2');
    expect(screen.getByText('Yoga matutino')).toHaveClass('done');
  });

  it('quita un entrenamiento y vuelve al estado vacío al quitar el último', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(savedPlan));
    renderWithProviders(<MyPlan />);

    await user.click(screen.getByRole('button', { name: 'Quitar Yoga matutino del plan' }));
    expect(screen.getAllByTestId('plan-item')).toHaveLength(1);

    await user.click(screen.getByRole('button', { name: 'Quitar Carrera de resistencia del plan' }));
    expect(screen.getByTestId('empty-plan')).toBeInTheDocument();
  });
});
