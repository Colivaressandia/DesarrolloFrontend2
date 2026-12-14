import '@testing-library/jest-dom';
import { server } from './mocks/server';

// MSW intercepta las llamadas de red durante todas las pruebas.
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));

afterEach(() => {
  server.resetHandlers();
  window.localStorage.clear();
});

afterAll(() => server.close());
