import { act, render, screen, waitFor } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { useUrlFilters } from './useUrlFilters';

type Filters = { query: string };

const codec = {
  read: (params: URLSearchParams): Filters => ({ query: params.get('query') ?? '' }),
  write: ({ query }: Filters) => new URLSearchParams(query ? { query } : {}),
};

function Harness() {
  const { filters, changeFilters } = useUrlFilters(codec);
  return (
    <input
      aria-label="alan"
      value={filters.query}
      onChange={(event) => changeFilters({ query: event.target.value })}
    />
  );
}

function openHarness(path: string) {
  const router = createMemoryRouter([{ path: '/', element: <Harness /> }], {
    initialEntries: [path],
  });
  render(<RouterProvider router={router} />);
  return router;
}

describe('useUrlFilters', () => {
  it('starts from the url and follows outside navigation', async () => {
    const router = openHarness('/?query=ilk');
    expect(screen.getByLabelText('alan')).toHaveValue('ilk');
    await act(() => router.navigate('/?query=son'));
    expect(screen.getByLabelText('alan')).toHaveValue('son');
  });

  it('publishes changes and keeps the latest value', async () => {
    const changes: ((patch: Filters) => void)[] = [];
    const router = createMemoryRouter(
      [
        {
          path: '/',
          Component: () => {
            changes.push(useUrlFilters(codec).changeFilters);
            return null;
          },
        },
      ],
      { initialEntries: ['/'] },
    );
    render(<RouterProvider router={router} />);
    'osilo'.split('').forEach((_, index, letters) => {
      act(() => changes[0]?.({ query: letters.slice(0, index + 1).join('') }));
    });
    await waitFor(() => expect(router.state.location.search).toBe('?query=osilo'));
  });
});
