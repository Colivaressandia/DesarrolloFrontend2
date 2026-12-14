import { screen } from '@testing-library/react';
import { PLAN_STORAGE_KEY } from '../context/PlanContext';
import { renderWithProviders } from '../testUtils';
import Header from './Header';

describe('Header', () => {
  it('muestra la navegación principal con el plan vacío', () => {
    renderWithProviders(<Header />);

    expect(screen.getByRole('link', { name: 'Entrenamientos' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: /Mi plan/ })).toHaveAttribute('href', '/plan');
    expect(screen.getByTestId('plan-count')).toHaveTextContent('0');
  });

  it('muestra cuántos entrenamientos hay en el plan', () => {
    window.localStorage.setItem(
      PLAN_STORAGE_KEY,
      JSON.stringify([{ id: '1', title: 'A', duration: 10, calories: 10, completed: false }])
    );
    renderWithProviders(<Header />);

    expect(screen.getByTestId('plan-count')).toHaveTextContent('1');
  });
});
