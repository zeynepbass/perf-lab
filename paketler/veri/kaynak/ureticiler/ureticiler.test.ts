import { siparisListesiSemasi, urunListesiSemasi } from '../model/semalar';
import { KATALOG_BOYUTU, siparisUret, urunUret, SIPARIS_SAYISI, BASVURU_TARIHI } from '.';
import { rastgeleOlustur } from './rastgele';

describe('rastgeleOlustur', () => {
  it('her seed için deterministiktir', () => {
    const [ilk, ikinci, diger] = [rastgeleOlustur(1), rastgeleOlustur(1), rastgeleOlustur(2)];
    const cizimler = Array.from({ length: 20 }, () => ilk.sonraki());
    expect(Array.from({ length: 20 }, () => ikinci.sonraki())).toEqual(cizimler);
    expect(Array.from({ length: 20 }, () => diger.sonraki())).not.toEqual(cizimler);
  });

  it('tam sayı sınırlarına ve ağırlıklara uyar', () => {
    const rastgele = rastgeleOlustur(9);
    const tamSayilar = Array.from({ length: 500 }, () => rastgele.tamSayi(3, 5));
    expect(new Set(tamSayilar)).toEqual(new Set([3, 4, 5]));
    const secimler = Array.from({ length: 500 }, () =>
      rastgele.agirlikli([
        ['rare', 1],
        ['common', 9],
      ] as const),
    );
    expect(secimler.filter((sec) => sec === 'common').length).toBeGreaterThan(400);
  });

  it('ağırlık boşsa yedeğe düşer, boş listeyi reddeder', () => {
    const rastgele = rastgeleOlustur(4);
    expect(rastgele.agirlikli([['only', 0]] as const)).toBe('only');
    expect(() => rastgele.sec([])).toThrow(RangeError);
  });
});

describe('veri kümesi', () => {
  const urunler = urunUret();
  const siparisler = siparisUret(urunler);

  it('söz verilen boyuta ulaşır', () => {
    expect(urunler).toHaveLength(KATALOG_BOYUTU);
    expect(siparisler).toHaveLength(SIPARIS_SAYISI);
  });

  it('deterministiktir', () => {
    expect(urunUret(50)).toEqual(urunler.slice(0, 50));
    expect(siparisUret(urunler, 50)).toEqual(siparisUret(urunler, 50));
  });

  it('şemalara uyar', () => {
    expect(urunListesiSemasi.safeParse(urunler).success).toBe(true);
    expect(siparisListesiSemasi.safeParse(siparisler).success).toBe(true);
  });

  it('siparişleri geçmiş aralığında yeniden eskiye dizer', () => {
    expect(siparisler.every(({ verilisZamani }) => verilisZamani <= BASVURU_TARIHI)).toBe(true);
    expect(
      siparisler.every(
        (siparis, sira) =>
          sira === 0 || siparis.verilisZamani <= (siparisler[sira - 1]?.verilisZamani ?? 0),
      ),
    ).toBe(true);
  });
});
