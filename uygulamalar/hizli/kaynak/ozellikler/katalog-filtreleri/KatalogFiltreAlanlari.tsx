import { ogeyiDegistir } from '@/ortak/yardimcilar/koleksiyonlar';
import {
  markalar,
  kategoriKimlikleri,
  kategoriEtiketleri,
  paraBicimle,
  tamSayiBicimle,
  FIYAT_SINIRI,
  type KatalogFiltreleri,
  type KategoriKimligi,
} from '@perf-lab/veri';
import { Dugme, OnayAlani, AralikKaydirici, CizimSondasi } from '@perf-lab/arayuz';
import { memo } from 'react';

export type KatalogSecimi = Pick<
  KatalogFiltreleri,
  'kategoriler' | 'markalar' | 'enDusukFiyat' | 'enYuksekFiyat' | 'stokta'
>;

type KatalogFiltreAlanlariOzellikleri = {
  adetler: Record<KategoriKimligi, number>;
  secim: KatalogSecimi;
  onChange: (yama: Partial<KatalogSecimi>) => void;
  sifirlaninca: () => void;
};

export const KatalogFiltreAlanlari = memo(function KatalogFiltreAlanlari({
  adetler,
  secim,
  onChange,
  sifirlaninca,
}: KatalogFiltreAlanlariOzellikleri) {
  return (
    <CizimSondasi kimlik="catalog-filters">
      <div className="grid gap-6">
        <fieldset>
          <legend className="mb-2 font-semibold">Kategori</legend>
          {kategoriKimlikleri.map((kategori) => (
            <OnayAlani
              key={kategori}
              etiket={kategoriEtiketleri[kategori]}
              ipucu={tamSayiBicimle(adetler[kategori])}
              isaretli={secim.kategoriler.includes(kategori)}
              onCheckedChange={() =>
                onChange({ kategoriler: ogeyiDegistir(secim.kategoriler, kategori) })
              }
            />
          ))}
        </fieldset>
        <fieldset>
          <legend className="mb-2 font-semibold">Marka</legend>
          {markalar.map((marka) => (
            <OnayAlani
              key={marka}
              etiket={marka}
              isaretli={secim.markalar.includes(marka)}
              onCheckedChange={() => onChange({ markalar: ogeyiDegistir(secim.markalar, marka) })}
            />
          ))}
        </fieldset>
        <fieldset>
          <legend className="mb-2 font-semibold">Fiyat</legend>
          <AralikKaydirici
            etiket="Fiyat"
            enAz={0}
            enCok={FIYAT_SINIRI}
            adim={500}
            deger={[secim.enDusukFiyat, secim.enYuksekFiyat]}
            onValueChange={([enDusukFiyat, enYuksekFiyat]) =>
              onChange({ enDusukFiyat, enYuksekFiyat })
            }
            degerBicimle={paraBicimle}
          />
        </fieldset>
        <OnayAlani
          etiket="Yalnızca stoktakiler"
          isaretli={secim.stokta}
          onCheckedChange={(stokta) => onChange({ stokta })}
        />
        <Dugme onClick={sifirlaninca}>Filtreleri temizle</Dugme>
      </div>
    </CizimSondasi>
  );
});
