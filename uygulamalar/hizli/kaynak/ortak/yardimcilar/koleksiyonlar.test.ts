import { ogeyiDegistir } from './koleksiyonlar';

it('eksik öğeyi ekler, var olanı çıkarır', () => {
  expect(ogeyiDegistir(['a'], 'b')).toEqual(['a', 'b']);
  expect(ogeyiDegistir(['a', 'b'], 'a')).toEqual(['b']);
});
