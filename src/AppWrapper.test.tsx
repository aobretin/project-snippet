import { render, screen } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router';

import { createRouter } from 'router';
import { useApi } from 'query/api';
import TestProviders from 'test-utils/TestProviders';
import { AuthContextProvider } from 'lib/useAuth';
import { useQueryClient } from '@tanstack/react-query';
import { useContext } from 'react';

export const CustomRouteProvider = () => {
  const api = useApi();
  const auth = useContext(AuthContextProvider);
  const client = useQueryClient();
  const routes = createMemoryRouter(createRouter(api, auth, client), { initialEntries: ['/'] });

  return <RouterProvider router={routes} />;
};

const setup = () => {
  render(
    <TestProviders>
      <CustomRouteProvider />
    </TestProviders>
  );
};

describe('AppWrapper', async () => {
  it.skip('should render', async () => {
    setup();

    expect(await screen.findByTestId('app-wrapper')).toBeTruthy();
  });

  it.skip('should display all nav modules', async () => {
    setup();

    expect(screen.getByText('Dashboard')).toBeTruthy();
    expect(screen.getByText('Projects')).toBeTruthy();
    expect(screen.getByText('Reports')).toBeTruthy();
    expect(screen.getByText('Governance')).toBeTruthy();
    expect(screen.getByText('Administration')).toBeTruthy();
    expect(screen.getByText('Audit')).toBeTruthy();
  });
});
