import { selectFavoriteCount, selectIsFavorite, useFavorites } from './favorites';

it('toggles without mutating the previous set', () => {
  const before = useFavorites.getState().ids;
  useFavorites.getState().toggle('p-00001');
  expect(before.size).toBe(0);
  expect(selectIsFavorite('p-00001')(useFavorites.getState())).toBe(true);
  expect(selectFavoriteCount(useFavorites.getState())).toBe(1);
  useFavorites.getState().toggle('p-00001');
  expect(selectFavoriteCount(useFavorites.getState())).toBe(0);
});
