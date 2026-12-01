import {
  markalar,
  kategoriKimlikleri,
  kategoriEtiketleri,
  kategoriyeGoreSay,
  paraBicimle,
  tamSayiBicimle,
  FIYAT_SINIRI,
  type KatalogFiltreleri,
  type Urun,
} from '@perf-lab/veri';
import { Dugme, OnayAlani, AralikKaydirici, CizimSondasi } from '@perf-lab/arayuz';
import _ from 'lodash';

type KatalogFiltreAlanlariOzellikleri = {
  urunler: readonly Urun[];
  filtreler: KatalogFiltreleri;
  onChange: (yama: Partial<KatalogFiltreleri>) => void;
  sifirlaninca: () => void;
};

export function KatalogFiltreAlanlari({
  urunler,
  filtreler,
  onChange,
  sifirlaninca,
}: KatalogFiltreAlanlariOzellikleri) {
  const adetler = kategoriyeGoreSay(urunler);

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
              isaretli={filtreler.kategoriler.includes(kategori)}
              onCheckedChange={() =>
                onChange({ kategoriler: _.xor(filtreler.kategoriler, [kategori]) })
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
              isaretli={filtreler.markalar.includes(marka)}
              onCheckedChange={() => onChange({ markalar: _.xor(filtreler.markalar, [marka]) })}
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
            deger={[filtreler.enDusukFiyat, filtreler.enYuksekFiyat]}
            onValueChange={([enDusukFiyat, enYuksekFiyat]) =>
              onChange({ enDusukFiyat, enYuksekFiyat })
            }
            degerBicimle={paraBicimle}
          />
        </fieldset>
        <OnayAlani
          etiket="Yalnızca stoktakiler"
          isaretli={filtreler.stokta}
          onCheckedChange={(stokta) => onChange({ stokta })}
        />
        <Dugme onClick={sifirlaninca}>Filtreleri temizle</Dugme>
      </div>
    </CizimSondasi>
  );
}
