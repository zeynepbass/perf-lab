import { urunlerSorgusu } from '@/varliklar/urun/sorgular';
import { FavoriAnahtari } from '@/ozellikler/favori-anahtari/FavoriAnahtari';
import { UrunKarti } from '@/varliklar/urun/UrunKarti';
import { anaGorselBoyutlari, UrunGorseli } from '@/varliklar/urun/UrunGorseli';
import { BulunamadiSayfasi } from '@/sayfalar/bulunamadi/BulunamadiSayfasi';
import { rotalar } from '@/ortak/yapilandirma/rotalar';
import { YuklemeHatasi } from '@/ortak/yardimcilar/YuklemeHatasi';
import { useRotaParametreleri } from '@/ortak/yardimcilar/useRotaParametreleri';
import {
  kategoriEtiketleri,
  urunuAnlat,
  ilgiliUrunleriBul,
  paraBicimle,
  tarihBicimle,
  tamSayiBicimle,
  urunOzellikleriniListele,
  urunKimligiSemasi,
} from '@perf-lab/veri';
import { Rozet, Dugme, Simge, Iskelet } from '@perf-lab/arayuz';
import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { Link } from 'react-router';
import { z } from 'zod';

const parametreSemasi = z.object({ urunKimligi: urunKimligiSemasi });

export default function UrunSayfasi() {
  const parametreler = useRotaParametreleri(parametreSemasi);
  const urunler = useQuery(urunlerSorgusu);

  const urunKimligi = parametreler?.urunKimligi;
  const urun = useMemo(
    () => urunler.data?.find(({ kimlik }) => kimlik === urunKimligi),
    [urunler.data, urunKimligi],
  );
  const ilgili = useMemo(
    () => (urun && urunler.data ? ilgiliUrunleriBul(urunler.data, urun) : []),
    [urunler.data, urun],
  );

  if (!parametreler) return <BulunamadiSayfasi />;
  if (urunler.isError) return <YuklemeHatasi yenidenDenenince={() => urunler.refetch()} />;
  if (urunler.isPending) {
    return (
      <div role="status" aria-label="Ürün yükleniyor" className="grid gap-6 lg:grid-cols-2">
        <Iskelet className="aspect-4/3 w-full" />
        <div className="grid content-start gap-4">
          <Iskelet className="h-8 w-3/4" />
          <Iskelet className="h-24" />
          <Iskelet className="h-40" />
        </div>
      </div>
    );
  }

  if (!urun) return <BulunamadiSayfasi />;

  return (
    <article>
      <Dugme asChild niyet="sade" olcu="kucuk" className="mb-4 -ml-3">
        <Link to={rotalar.katalog}>
          <Simge ad="geri" className="size-4" />
          Kataloğa dön
        </Link>
      </Dugme>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="grid content-start gap-2">
          <div className="border border-cizgi">
            <UrunGorseli
              kategori={urun.kategori}
              alt={urun.ad}
              olculer={anaGorselBoyutlari}
              oncelik
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="overflow-hidden border border-cizgi">
              <div className="origin-[30%_50%] scale-200">
                <UrunGorseli
                  kategori={urun.kategori}
                  alt="Sol ayrıntı"
                  olculer={anaGorselBoyutlari}
                />
              </div>
            </div>
            <div className="overflow-hidden border border-cizgi">
              <div className="origin-[72%_50%] scale-200">
                <UrunGorseli
                  kategori={urun.kategori}
                  alt="Sağ ayrıntı"
                  olculer={anaGorselBoyutlari}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="grid content-start gap-5">
          <div>
            <p className="altyazi">
              {urun.kimlik} / {kategoriEtiketleri[urun.kategori]}
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{urun.ad}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Rozet ton={urun.stok > 0 ? 'olumlu' : 'tehlike'}>
              {urun.stok > 0 ? `stok ${urun.stok}` : 'tükendi'}
            </Rozet>
            <Rozet>
              {urun.puan.toFixed(1)}/5 ({tamSayiBicimle(urun.yorumSayisi)} yorum)
            </Rozet>
          </div>
          <p className="gosterge text-3xl font-semibold">{paraBicimle(urun.fiyat)}</p>
          <p className="max-w-prose text-murekkep-soluk">{urunuAnlat(urun)}</p>
          <dl className="border-t border-cizgi">
            {[
              ...urunOzellikleriniListele(urun),
              { etiket: 'Çıkış tarihi', deger: tarihBicimle(urun.cikisZamani) },
            ].map(({ etiket, deger }) => (
              <div
                key={etiket}
                className="flex justify-between gap-4 border-b border-cizgi py-(--hucre-y)"
              >
                <dt className="text-murekkep-soluk">{etiket}</dt>
                <dd className="gosterge">{deger}</dd>
              </div>
            ))}
          </dl>
          <FavoriAnahtari urunKimligi={urun.kimlik} />
        </div>
      </div>
      <section aria-labelledby="related-heading" className="mt-10">
        <h2 id="related-heading" className="mb-4 text-xl font-semibold">
          İlgili ürünler
        </h2>
        <ul className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-6">
          {ilgili.map((madde) => (
            <li key={madde.kimlik}>
              <UrunKarti urun={madde} />
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
