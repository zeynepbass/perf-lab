import { act, render } from '@testing-library/react';
import { kesisimTaklidi } from '../../../../../testler/butunlesik/ortam';
import { useNobetci } from './useNobetci';

function Duzenek({ ulasinca }: { ulasinca: () => void }) {
  const ref = useNobetci(ulasinca);
  return <div ref={ref} />;
}

it('gözcü görünür olduğunda bildirir', () => {
  const tetikleyici = kesisimTaklidi();
  const ulasinca = vi.fn();
  render(<Duzenek ulasinca={ulasinca} />);
  act(tetikleyici);
  expect(ulasinca).toHaveBeenCalledOnce();
  vi.unstubAllGlobals();
});
