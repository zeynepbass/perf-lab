import { toggleItem } from './collections';

it('adds missing items and removes present ones', () => {
  expect(toggleItem(['a'], 'b')).toEqual(['a', 'b']);
  expect(toggleItem(['a', 'b'], 'a')).toEqual(['b']);
});
