import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { crearStore } from '../src/store';

/** Renderiza un componente con store Redux aislado y router en memoria. */
export function renderWithProviders(ui, { route = '/', preloadedState, store } = {}) {
  const storeUsado = store || crearStore(preloadedState);
  const utilidades = render(
    <Provider store={storeUsado}>
      <MemoryRouter initialEntries={[route]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>{ui}</MemoryRouter>
    </Provider>,
  );
  return { store: storeUsado, ...utilidades };
}

/** Respuesta falsa de fetch. */
export function respuestaJson(cuerpo, { ok = true, status = 200 } = {}) {
  return { ok, status, json: async () => cuerpo };
}
