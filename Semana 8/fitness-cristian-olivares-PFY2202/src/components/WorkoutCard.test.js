import { screen } from '@testing-library/react';
import { renderWithProviders } from '../testUtils';
import WorkoutCard from './WorkoutCard';

const workout = { id: '4', title: 'HIIT quema grasa', duration: 25, category: 'hiit' };

describe('WorkoutCard', () => {
  it('muestra título, duración y categoría', () => {
    renderWithProviders(<WorkoutCard workout={workout} />);

    expect(screen.getByRole('heading', { name: 'HIIT quema grasa' })).toBeInTheDocument();
    expect(screen.getByText('25 min')).toBeInTheDocument();
    expect(screen.getByText('HIIT')).toBeInTheDocument();
  });

  it('enlaza al detalle del entrenamiento', () => {
    renderWithProviders(<WorkoutCard workout={workout} />);

    expect(screen.getByRole('link', { name: 'Ver detalle de HIIT quema grasa' })).toHaveAttribute(
      'href',
      '/workouts/4'
    );
  });

  it('muestra un icono genérico para categorías no reconocidas', () => {
    renderWithProviders(<WorkoutCard workout={{ ...workout, category: 'otra' }} />);

    expect(screen.getByText('💪')).toHaveAttribute('aria-hidden', 'true');
  });
});
