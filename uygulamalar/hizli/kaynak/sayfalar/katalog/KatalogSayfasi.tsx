import { urunlerSorgusu } from '@/varliklar/urun/sorgular';
import { KatalogFiltreAlanlari } from '@/ozellikler/katalog-filtreleri/KatalogFiltreAlanlari';
import { KatalogAracCubugu } from '@/ozellikler/katalog-filtreleri/KatalogAracCubugu';
import { SanalUrunIzgarasi } from '@/ozellikler/urun-izgarasi/SanalUrunIzgarasi';
import { YuklemeHatasi } from '@/ortak/yardimcilar/YuklemeHatasi';
import { useAdresFiltreleri } from '@/ortak/yardimcilar/useAdresFiltreleri';
import {
  kategoriyeGoreSay,
  urunDiziniOlustur,
  varsayilanKatalogFiltreleri,
  tamSayiBicimle,
  katalogFiltreleriniOku,
  urunDizinindeAra,
  urunleriSirala,
  katalogFiltreleriniYaz,
  type Urun,
} from '@perf-lab/veri';
import { Dugme, SayfaBasligi, IskeletIzgara, DurumIletisi } from '@perf-lab/arayuz';
import { useQuery } from '@tanstack/react-query';
import { useCallback, useDeferredValue, useMemo } from 'react';

const filtreCevirici = { oku: katalogFiltreleriniOku, yaz: katalogFiltreleriniYaz };
const urunYok: readonly Urun[] = [];

export default function KatalogSayfasi() {
  const urunler = useQuery(urunlerSorgusu);
  const { filtreler, filtreleriDegistir } = useAdresFiltreleri(filtreCevirici);
  const filtreleriSifirla = useCallback(
    () => filtreleriDegistir(varsayilanKatalogFiltreleri),
    [filtreleriDegistir],
  );

  const tumUrunler = urunler.data ?? urunYok;
  const adetler = useMemo(() => kategoriyeGoreSay(tumUrunler), [tumUrunler]);
  const sira = useMemo(() => urunDiziniOlustur(tumUrunler), [tumUrunler]);
  const ertelenmisFiltreler = useDeferredValue(filtreler);
  const bayatMi = ertelenmisFiltreler !== filtreler;
  const eslesmeler = useMemo(
    () => urunleriSirala(urunDizinindeAra(sira, ertelenmisFiltreler), ertelenmisFiltreler.siralama),
    [sira, ertelenmisFiltreler],
  );
  const { kategoriler, markalar, enDusukFiyat, enYuksekFiyat, stokta } = filtreler;
  const secim = useMemo(
    () => ({ kategoriler, markalar, enDusukFiyat, enYuksekFiyat, stokta }),
    [kategoriler, markalar, enDusukFiyat, enYuksekFiyat, stokta],
  );

  if (urunler.isError) return <YuklemeHatasi yenidenDenenince={() => urunler.refetch()} />;

  const filtreAlanlari = (
    <KatalogFiltreAlanlari
      adetler={adetler}
      secim={secim}
      onChange={filtreleriDegistir}
      sifirlaninca={filtreleriSifirla}
    />
  );

  return (
    <>
      <SayfaBasligi
        baslik="Katalog"
        ozet={
          <>
            <span className="gosterge">{tamSayiBicimle(eslesmeler.length)}</span> ürün
          </>
        }
      />
      <KatalogAracCubugu
        sorgu={filtreler.sorgu}
        siralama={filtreler.siralama}
        onChange={filtreleriDegistir}
        filtreAlanlari={filtreAlanlari}
      />
      <div className="grid gap-6 xl:grid-cols-[15rem_minmax(0,1fr)]">
        <aside aria-label="Katalog filtreleri" className="hidden xl:block">
          {filtreAlanlari}
        </aside>
        <section
          aria-label="Ürünler"
          aria-busy={bayatMi}
          className="transition-opacity aria-busy:opacity-60"
        >
          {urunler.isPending ? (
            <IskeletIzgara
              adet={12}
              etiket="Ürünler yükleniyor"
              className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-4"
              ogeSinifi="h-72"
            />
          ) : eslesmeler.length === 0 ? (
            <DurumIletisi
              baslik="Eşleşen ürün yok"
              aciklama="Arama metnini kısaltmayı ya da filtreleri gevşetmeyi dene."
              eylem={<Dugme onClick={filtreleriSifirla}>Filtreleri temizle</Dugme>}
            />
          ) : (
            <SanalUrunIzgarasi urunler={eslesmeler} />
          )}
        </section>
      </div>
    </>
  );
}
