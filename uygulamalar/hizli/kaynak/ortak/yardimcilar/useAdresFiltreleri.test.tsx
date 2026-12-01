import { act, render, screen, waitFor } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { useAdresFiltreleri } from './useAdresFiltreleri';

type Filtreler = { sorgu: string };

const cevirici = {
  oku: (parametreler: URLSearchParams): Filtreler => ({ sorgu: parametreler.get('sorgu') ?? '' }),
  yaz: ({ sorgu }: Filtreler) => new URLSearchParams(sorgu ? { sorgu } : {}),
};

function Duzenek() {
  const { filtreler, filtreleriDegistir } = useAdresFiltreleri(cevirici);
  return (
    <input
      aria-label="alan"
      value={filtreler.sorgu}
      onChange={(event) => filtreleriDegistir({ sorgu: event.target.value })}
    />
  );
}

function duzenegiAc(yol: string) {
  const yonlendirici = createMemoryRouter([{ path: '/', element: <Duzenek /> }], {
    initialEntries: [yol],
  });
  render(<RouterProvider router={yonlendirici} />);
  return yonlendirici;
}

describe('useAdresFiltreleri', () => {
  it('adresten başlar ve dış gezinmeyi izler', async () => {
    const yonlendirici = duzenegiAc('/?sorgu=ilk');
    expect(screen.getByLabelText('alan')).toHaveValue('ilk');
    await act(() => yonlendirici.navigate('/?sorgu=son'));
    expect(screen.getByLabelText('alan')).toHaveValue('son');
  });

  it('değişikliği yayınlar ve son değeri korur', async () => {
    const degisiklikler: ((yama: Filtreler) => void)[] = [];
    const yonlendirici = createMemoryRouter(
      [
        {
          path: '/',
          Component: () => {
            degisiklikler.push(useAdresFiltreleri(cevirici).filtreleriDegistir);
            return null;
          },
        },
      ],
      { initialEntries: ['/'] },
    );
    render(<RouterProvider router={yonlendirici} />);
    'osilo'.split('').forEach((_, sira, harfler) => {
      act(() => degisiklikler[0]?.({ sorgu: harfler.slice(0, sira + 1).join('') }));
    });
    await waitFor(() => expect(yonlendirici.state.location.search).toBe('?sorgu=osilo'));
  });
});
