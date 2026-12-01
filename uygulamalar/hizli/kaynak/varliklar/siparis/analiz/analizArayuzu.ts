import { toplamlarinaGore } from '@/varliklar/siparis/toplamlarinaGore';
import { jsonGetir } from '@/ortak/yardimcilar/jsonGetir';
import {
  siparisleriFiltrele,
  siparisleriGrupla,
  siparisListesiSemasi,
  urunListesiSemasi,
  BASVURU_TARIHI,
  siparisleriOzetle,
  type GruplamaRaporu,
  type GruplamaIstegi,
  type Siparis,
  type SiparisFiltreleri,
  type SiparisOzeti,
  type Urun,
} from '@perf-lab/veri';

export type KategoriToplami = { kimlik: string; etiket: string; deger: number };

export type PanoOzeti = SiparisOzeti & {
  bolgeler: KategoriToplami[];
  channels: KategoriToplami[];
};

export type GruplamaCiktisi = { rapor: GruplamaRaporu; sure: number };

export type AnalizArayuzu = {
  hazirla: () => Promise<number>;
  ozetle: (filtreler: SiparisFiltreleri) => Promise<PanoOzeti>;
  sayfayiOku: (filtreler: SiparisFiltreleri, kayma: number, sinir: number) => Promise<Siparis[]>;
  grup: (istek: GruplamaIstegi) => Promise<GruplamaCiktisi>;
};

function basariliyiTut<Deger>(yukle: () => Promise<Deger>) {
  let bekleyen: Promise<Deger> | null = null;
  return () => {
    bekleyen ??= yukle().catch((hata: unknown) => {
      bekleyen = null;
      throw hata;
    });
    return bekleyen;
  };
}

export function analizArayuzuOlustur(): AnalizArayuzu {
  const siparisleriYukle = basariliyiTut<Siparis[]>(() =>
    jsonGetir('veri/siparisler.json', siparisListesiSemasi),
  );
  const urunleriYukle = basariliyiTut<Urun[]>(() =>
    jsonGetir('veri/urunler.json', urunListesiSemasi),
  );
  let sonEslesme: { anahtar: string; siparisler: Siparis[] } | null = null;

  const siparisleriEsle = async (filtreler: SiparisFiltreleri) => {
    const siparisler = await siparisleriYukle();
    const anahtar = JSON.stringify(filtreler);
    if (sonEslesme?.anahtar !== anahtar) {
      sonEslesme = {
        anahtar,
        siparisler: siparisleriFiltrele(siparisler, filtreler, BASVURU_TARIHI),
      };
    }
    return sonEslesme.siparisler;
  };

  return {
    hazirla: async () => {
      const [siparisler] = await Promise.all([siparisleriYukle(), urunleriYukle()]);
      return siparisler.length;
    },
    ozetle: async (filtreler) => {
      const eslesmeler = await siparisleriEsle(filtreler);
      return {
        ...siparisleriOzetle(eslesmeler, filtreler.donem, BASVURU_TARIHI),
        bolgeler: toplamlarinaGore(eslesmeler, 'bolge'),
        channels: toplamlarinaGore(eslesmeler, 'kanal'),
      };
    },
    sayfayiOku: async (filtreler, kayma, sinir) => {
      const eslesmeler = await siparisleriEsle(filtreler);
      return eslesmeler.slice(kayma, kayma + sinir);
    },
    grup: async (istek) => {
      const [siparisler, urunler] = await Promise.all([siparisleriYukle(), urunleriYukle()]);
      const baslangicZamani = performance.now();
      const rapor = siparisleriGrupla(siparisler, urunler, istek);
      return { rapor, sure: performance.now() - baslangicZamani };
    },
  };
}
