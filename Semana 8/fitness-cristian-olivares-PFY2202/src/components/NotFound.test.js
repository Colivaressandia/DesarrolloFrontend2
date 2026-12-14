import { screen } from '@testing-library/react';
import { renderWithProviders } from '../testUtils';
import NotFound from './NotFound';

describe('NotFound', () => {
  it('informa que la página no existe y ofrece volver al inicio', () => {
    renderWithProviders(<NotFound />);

    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ir al inicio' })).toHaveAttribute('href', '/');
  });
});
