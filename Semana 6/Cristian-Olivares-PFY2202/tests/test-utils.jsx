import { ApolloProvider } from '@apollo/client/react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { apolloClient } from '../src/services/apolloClient';

export function renderConProveedores(ui, { ruta = '/' } = {}) {
  return render(
    <ApolloProvider client={apolloClient}>
      <MemoryRouter initialEntries={[ruta]}>{ui}</MemoryRouter>
    </ApolloProvider>,
  );
}
