import { rastgeleOlustur } from '../ureticiler/rastgele';
import type { Siparis, Urun } from '../model/semalar';
import {
  kategoriEtiketleri,
  kanalEtiketleri,
  bolgeEtiketleri,
  type KategoriKimligi,
} from '../model/sozluk';
import { dagilimGrafigi, aritmetikOrtalama, ceyreklik, standartSapma, birikim } from './istatistik';

export const gruplamaBoyutlari = ['bolge', 'kanal', 'kategori', 'marka'] as const;
export type GruplamaBoyutu = (typeof gruplamaBoyutlari)[number];

export const orneklemeSayilari = ['50', '200', '500'] as const;
export type OrneklemeSayisi = (typeof orneklemeSayilari)[number];

export type GrupIstatistikleri = {
  kimlik: string;
  etiket: string;
  adet: number;
  toplam: number;
  aritmetikOrtalama: number;
  medyan: number;
  p95: number;
  sapma: number;
  guven: readonly [number, number];
};

export type GruplamaRaporu = {
  gruplar: GrupIstatistikleri[];
  dagilim: { baslangic: number; bitis: number; adet: number }[];
  orneklemBoyutu: number;
  ornekleme: number;
};

export type GruplamaIstegi = { boyut: GruplamaBoyutu; ornekleme: number };

const DAGILIM_ARALIKLARI = 32;

function onyuklemeAraligi(degerler: Float64Array, ornekleme: number, tohum: number) {
  const rastgele = rastgeleOlustur(tohum);
  const ortalamalar = new Float64Array(ornekleme);
  for (let yuvarla = 0; yuvarla < ornekleme; yuvarla += 1) {
    let toplam = 0;
    for (let ciz = 0; ciz < degerler.length; ciz += 1) {
      toplam += degerler[Math.floor(rastgele.sonraki() * degerler.length)] ?? 0;
    }
    ortalamalar[yuvarla] = toplam / degerler.length;
  }
  ortalamalar.sort();
  return [ceyreklik(ortalamalar, 0.025), ceyreklik(ortalamalar, 0.975)] as const;
}

function etiketBul(boyut: GruplamaBoyutu, anahtar: string) {
  const sozlukler: Record<GruplamaBoyutu, Record<string, string>> = {
    bolge: bolgeEtiketleri,
    kanal: kanalEtiketleri,
    kategori: kategoriEtiketleri,
    marka: {},
  };
  return sozlukler[boyut][anahtar] ?? anahtar;
}

function anahtarBul(
  boyut: GruplamaBoyutu,
  siparis: Siparis,
  urun: { kategori: KategoriKimligi; marka: string } | undefined,
) {
  if (boyut === 'bolge') return siparis.bolge;
  if (boyut === 'kanal') return siparis.kanal;
  return urun?.[boyut];
}

export function siparisleriGrupla(
  siparisler: readonly Siparis[],
  urunler: readonly Urun[],
  { boyut, ornekleme }: GruplamaIstegi,
): GruplamaRaporu {
  const kimligeGoreUrunler = new Map(urunler.map((urun) => [urun.kimlik, urun]));
  const anahtaraGoreToplamlar = new Map<string, number[]>();

  for (const siparis of siparisler) {
    const anahtar = anahtarBul(boyut, siparis, kimligeGoreUrunler.get(siparis.urunKimligi));
    if (!anahtar) continue;
    const toplamlar = anahtaraGoreToplamlar.get(anahtar);
    if (toplamlar) toplamlar.push(siparis.toplam);
    else anahtaraGoreToplamlar.set(anahtar, [siparis.toplam]);
  }

  const gruplar = [...anahtaraGoreToplamlar]
    .map(([kimlik, toplamlar], sira): GrupIstatistikleri => {
      const sirali = Float64Array.from(toplamlar).sort();
      return {
        kimlik,
        etiket: etiketBul(boyut, kimlik),
        adet: sirali.length,
        toplam: birikim(sirali),
        aritmetikOrtalama: aritmetikOrtalama(sirali),
        medyan: ceyreklik(sirali, 0.5),
        p95: ceyreklik(sirali, 0.95),
        sapma: standartSapma(sirali),
        guven: onyuklemeAraligi(sirali, ornekleme, 1_000 + sira),
      };
    })
    .sort((a, b) => b.toplam - a.toplam);

  const tumToplamlar = Float64Array.from(siparisler, ({ toplam }) => toplam).sort();
  return {
    gruplar,
    dagilim: dagilimGrafigi(
      tumToplamlar,
      DAGILIM_ARALIKLARI,
      Math.max(1, ceyreklik(tumToplamlar, 0.95)),
    ),
    orneklemBoyutu: siparisler.length,
    ornekleme,
  };
}
