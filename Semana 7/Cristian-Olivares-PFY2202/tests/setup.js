import { afterAll, afterEach, beforeAll } from '@jest/globals';
import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { setupServer } from 'msw/node';
import { handlers } from '../src/mocks/handlers';
import { apolloClient } from '../src/services/apolloClient';
import { invalidarCache } from '../src/services/apiClient';
import { fijarModo } from '../src/mocks/config';

const fetchOriginal = globalThis.fetch;
const fetchAbsoluto = (input, init) => {
  const url = typeof input === 'string' && input.startsWith('/')
    ? new URL(input, window.location.origin)
    : input;
  return fetchOriginal(url, init);
};

globalThis.fetch = fetchAbsoluto;

export const server = setupServer(...handlers);

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(async () => {
  cleanup();
  server.resetHandlers();
  invalidarCache();
  fijarModo('normal');
  await apolloClient.clearStore();
});
afterAll(() => server.close());
