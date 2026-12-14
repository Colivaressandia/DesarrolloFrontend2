import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CategoryFilter from './CategoryFilter';

describe('CategoryFilter', () => {
  it('muestra la opción "Todos" y cada categoría', () => {
    render(<CategoryFilter categories={['cardio', 'fuerza']} selected="todos" onSelect={() => {}} />);

    expect(screen.getByRole('button', { name: 'Todos' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cardio' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Fuerza' })).toBeInTheDocument();
  });

  it('marca como presionada solo la categoría seleccionada', () => {
    render(<CategoryFilter categories={['cardio', 'fuerza']} selected="cardio" onSelect={() => {}} />);

    expect(screen.getByRole('button', { name: 'Cardio' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Todos' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('avisa qué categoría eligió el usuario', async () => {
    const user = userEvent.setup();
    const onSelect = jest.fn();
    render(<CategoryFilter categories={['cardio']} selected="todos" onSelect={onSelect} />);

    await user.click(screen.getByRole('button', { name: 'Cardio' }));

    expect(onSelect).toHaveBeenCalledWith('cardio');
  });
});
