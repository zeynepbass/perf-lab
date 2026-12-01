import { siparisiBul, araliktakiSayfalar } from './siparisSayfalama';

describe('sipariş sayfalama', () => {
  it('görünen aralığın değdiği her sayfayı listeler', () => {
    expect(araliktakiSayfalar(0, 20)).toEqual([0]);
    expect(araliktakiSayfalar(95, 210)).toEqual([0, 1, 2]);
    expect(araliktakiSayfalar(0, -1)).toEqual([0]);
  });

  it('siparişi sayfası içinde bulur', () => {
    expect(siparisiBul(245)).toEqual({ sayfa: 2, yer: 45 });
  });
});
