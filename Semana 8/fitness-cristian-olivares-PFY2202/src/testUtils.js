import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { PlanProvider } from './context/PlanContext';

// Renderiza un componente con Router y el contexto del plan, como en la app real.
export function renderWithProviders(ui, { route = '/' } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <PlanProvider>{ui}</PlanProvider>
    </MemoryRouter>
  );
}
