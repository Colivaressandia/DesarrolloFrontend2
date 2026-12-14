import { act, render, renderHook, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PLAN_STORAGE_KEY, PlanProvider, loadPlan, usePlan } from './PlanContext';

const workout = { id: '1', title: 'Carrera', duration: 45, category: 'cardio', calories: 550 };

function Consumer() {
  const { items, addToPlan, toggleCompleted, removeFromPlan, isInPlan } = usePlan();
  return (
    <div>
      <p data-testid="count">{items.length}</p>
      <p data-testid="in-plan">{String(isInPlan('1'))}</p>
      <p data-testid="completed">{String(items[0]?.completed)}</p>
      <button onClick={() => addToPlan(workout)}>agregar</button>
      <button onClick={() => toggleCompleted('1')}>completar</button>
      <button onClick={() => removeFromPlan('1')}>quitar</button>
    </div>
  );
}

describe('PlanContext', () => {
  it('agrega un entrenamiento al plan una sola vez', async () => {
    const user = userEvent.setup();
    render(<Consumer />, { wrapper: PlanProvider });

    await user.click(screen.getByText('agregar'));
    await user.click(screen.getByText('agregar'));

    expect(screen.getByTestId('count')).toHaveTextContent('1');
    expect(screen.getByTestId('in-plan')).toHaveTextContent('true');
    expect(screen.getByTestId('completed')).toHaveTextContent('false');
  });

  it('marca y desmarca un entrenamiento como completado', async () => {
    const user = userEvent.setup();
    render(<Consumer />, { wrapper: PlanProvider });

    await user.click(screen.getByText('agregar'));
    await user.click(screen.getByText('completar'));
    expect(screen.getByTestId('completed')).toHaveTextContent('true');

    await user.click(screen.getByText('completar'));
    expect(screen.getByTestId('completed')).toHaveTextContent('false');
  });

  it('quita un entrenamiento del plan', async () => {
    const user = userEvent.setup();
    render(<Consumer />, { wrapper: PlanProvider });

    await user.click(screen.getByText('agregar'));
    await user.click(screen.getByText('quitar'));

    expect(screen.getByTestId('count')).toHaveTextContent('0');
    expect(screen.getByTestId('in-plan')).toHaveTextContent('false');
  });

  it('guarda el plan en localStorage y lo recupera al volver a montar', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<Consumer />, { wrapper: PlanProvider });
    await user.click(screen.getByText('agregar'));
    unmount();

    expect(JSON.parse(window.localStorage.getItem(PLAN_STORAGE_KEY))).toHaveLength(1);

    render(<Consumer />, { wrapper: PlanProvider });
    expect(screen.getByTestId('count')).toHaveTextContent('1');
  });

  it('parte con un plan vacío si el contenido guardado está dañado', () => {
    window.localStorage.setItem(PLAN_STORAGE_KEY, '{no es json');
    expect(loadPlan()).toEqual([]);
  });

  it('parte con un plan vacío si lo guardado no es una lista', () => {
    window.localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify({ id: '1' }));
    expect(loadPlan()).toEqual([]);
  });

  it('sigue funcionando en memoria si localStorage no permite guardar', async () => {
    const user = userEvent.setup();
    const setItem = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Cuota excedida');
    });
    render(<Consumer />, { wrapper: PlanProvider });

    await user.click(screen.getByText('agregar'));

    expect(screen.getByTestId('count')).toHaveTextContent('1');
    setItem.mockRestore();
  });

  it('lanza un error si usePlan se usa fuera del PlanProvider', () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => renderHook(() => usePlan())).toThrow(
      'usePlan debe usarse dentro de un PlanProvider'
    );
    consoleError.mockRestore();
  });

  it('expone las acciones dentro de act con renderHook', () => {
    const { result } = renderHook(() => usePlan(), { wrapper: PlanProvider });
    act(() => result.current.addToPlan(workout));
    expect(result.current.items).toHaveLength(1);
  });
});
