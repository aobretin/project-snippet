import { render, screen, waitFor } from '@testing-library/react';
import Breadcrumbs from './Breadcrumbs';
import { RouterProvider, createMemoryRouter } from 'react-router';

const mockData: Record<string, string> = { '123': 'Project 123' };

const setup = (data: Record<string, string> = mockData) => {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        children: [
          {
            path: 'projects',
            handle: { getCrumb: () => 'projects' },
            children: [
              {
                path: ':projectId',
                loader: ({ params }) => {
                  const id = params.projectId || 'invalid-id';
                  const name = data[id] || 'Unknown';
                  return { data: { name } };
                },
                handle: { getCrumb: (name) => name },
                children: [
                  {
                    path: 'edit',
                    handle: { getCrumb: () => 'edit' },
                    element: <Breadcrumbs />,
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
    {
      initialEntries: ['/', '/projects', '/projects/123', '/projects/123/edit'],
    }
  );
  render(<RouterProvider router={router} />);
};

describe('Breadcrumbs', () => {
  it('should render', async () => {
    setup();

    await waitFor(() => expect(screen.getByText('projects')).toBeTruthy());
    expect(screen.getByText('Project 123')).toBeTruthy();
    expect(screen.getByText('edit')).toBeTruthy();
  });
});
