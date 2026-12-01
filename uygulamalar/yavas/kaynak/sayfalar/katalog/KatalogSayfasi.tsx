import { urunleriYukle } from '@/varliklar/urun/api';
import { UrunKarti } from '@/varliklar/urun/UrunKarti';
import { KatalogFiltreAlanlari } from '@/ozellikler/katalog-filtreleri/KatalogFiltreAlanlari';
import { useUygulamaDurumu } from '@/ortak/yardimcilar/uygulamaDurumu';
import { YuklemeHatasi } from '@/ortak/yardimcilar/YuklemeHatasi';
import { useUzakVeri } from '@/ortak/yardimcilar/useUzakVeri';
import { useNobetci } from '@/ortak/yardimcilar/useNobetci';
import {
  varsayilanKatalogFiltreleri,
  urunleriFiltrele,
  tamSayiBicimle,
  katalogFiltreleriniOku,
  urunleriSirala,
  katalogFiltreleriniYaz,
  type KatalogFiltreleri,
  type KatalogSiralamasi,
} from '@perf-lab/veri';
import {
  Dugme,
  Simge,
  SayfaBasligi,
  AramaAlani,
  Secim,
  YanPanel,
  IskeletIzgara,
  DurumIletisi,
  type SecimSecenegi,
} from '@perf-lab/arayuz';
import { useState } from 'react';
import { useSearchParams } from 'react-router';

const SAYFA_BOYUTU = 200;
const izgaraStilleri = 'grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5';

export function KatalogSayfasi() {
  const [aramaParametreleri, aramaParametreleriniAyarla] = useSearchParams();
  const { favoriler, favoriDegistir, gorunurUrunler, gorunurUrunleriAyarla } = useUygulamaDurumu();
  const urunler = useUzakVeri(urunleriYukle);
  const [filtreler, filtreleriAyarla] = useState(() => katalogFiltreleriniOku(aramaParametreleri));
  const nobetciRef = useNobetci(() => gorunurUrunleriAyarla(gorunurUrunler + SAYFA_BOYUTU));

  const siralamaSecenekleri: SecimSecenegi<KatalogSiralamasi>[] = [
    { deger: 'populer', etiket: 'En popüler' },
    { deger: 'fiyat-artan', etiket: 'Fiyat: artan' },
    { deger: 'fiyat-azalan', etiket: 'Fiyat: azalan' },
    { deger: 'puan', etiket: 'Puan' },
    { deger: 'yeni', etiket: 'En yeni' },
  ];

  const filtreleriDegistir = (yama: Partial<KatalogFiltreleri>) => {
    gorunurUrunleriAyarla(SAYFA_BOYUTU);
    filtreleriAyarla({ ...filtreler, ...yama });
    aramaParametreleriniAyarla(katalogFiltreleriniYaz({ ...filtreler, ...yama }), {
      replace: true,
    });
  };
  const filtreleriSifirla = () => filtreleriDegistir(varsayilanKatalogFiltreleri);

  if (urunler.durum === 'hata') return <YuklemeHatasi yenidenDenenince={urunler.yenidenDene} />;

  const tumUrunler = urunler.veri ?? [];
  const eslesmeler = urunleriSirala(urunleriFiltrele(tumUrunler, filtreler), filtreler.siralama);
  const gorunur = eslesmeler.slice(0, gorunurUrunler);
  const filtreAlanlari = (
    <KatalogFiltreAlanlari
      urunler={tumUrunler}
      filtreler={filtreler}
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
      <div className="mb-4 flex flex-wrap gap-2">
        <AramaAlani
          etiket="Ürün ara"
          value={filtreler.sorgu}
          onValueChange={(sorgu) => filtreleriDegistir({ sorgu })}
          className="min-w-52 flex-1"
        />
        <Secim
          etiket="Sıralama"
          deger={filtreler.siralama}
          secenekler={siralamaSecenekleri}
          onValueChange={(siralama) => filtreleriDegistir({ siralama })}
          className="flex-1 sm:w-48 sm:flex-none"
        />
        <div className="xl:hidden">
          <YanPanel
            baslik="Filtreler"
            tetikleyici={
              <Dugme>
                <Simge ad="filtre" className="size-4" />
                Filtreler
              </Dugme>
            }
          >
            {filtreAlanlari}
          </YanPanel>
        </div>
      </div>
      <div className="grid gap-6 xl:grid-cols-[15rem_minmax(0,1fr)]">
        <aside aria-label="Katalog filtreleri" className="hidden xl:block">
          {filtreAlanlari}
        </aside>
        <section aria-label="Ürünler">
          {urunler.durum === 'yukleniyor' ? (
            <IskeletIzgara
              adet={12}
              etiket="Ürünler yükleniyor"
              className={izgaraStilleri}
              ogeSinifi="h-72"
            />
          ) : eslesmeler.length === 0 ? (
            <DurumIletisi
              baslik="Eşleşen ürün yok"
              aciklama="Arama metnini kısaltmayı ya da filtreleri gevşetmeyi dene."
              eylem={<Dugme onClick={filtreleriSifirla}>Filtreleri temizle</Dugme>}
            />
          ) : (
            <ul className={izgaraStilleri}>
              {gorunur.map((urun) => (
                <li key={urun.kimlik}>
                  <UrunKarti
                    urun={urun}
                    favoriMi={favoriler.includes(urun.kimlik)}
                    favoriDegisince={() => favoriDegistir(urun.kimlik)}
                  />
                </li>
              ))}
            </ul>
          )}
          {urunler.durum === 'hazir' && gorunur.length < eslesmeler.length ? (
            <div ref={nobetciRef} className="h-10" />
          ) : null}
        </section>
      </div>
    </>
  );
}
