import { favoriSayisiniSec, favoriMiSec, useFavoriler } from './favoriler';

it('önceki kümeyi değiştirmeden açıp kapatır', () => {
  const oncesi = useFavoriler.getState().kimlikler;
  useFavoriler.getState().degistir('u-00001');
  expect(oncesi.size).toBe(0);
  expect(favoriMiSec('u-00001')(useFavoriler.getState())).toBe(true);
  expect(favoriSayisiniSec(useFavoriler.getState())).toBe(1);
  useFavoriler.getState().degistir('u-00001');
  expect(favoriSayisiniSec(useFavoriler.getState())).toBe(0);
});
