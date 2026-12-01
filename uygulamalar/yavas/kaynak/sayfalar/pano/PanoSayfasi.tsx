import { siparisleriYukle } from '@/varliklar/siparis/api';
import { SiparisBasligi, SiparisSatiri } from '@/varliklar/siparis/SiparisSatiri';
import { SiparisFiltreAlanlari } from '@/ozellikler/siparis-filtreleri/SiparisFiltreAlanlari';
import { useUygulamaDurumu } from '@/ortak/yardimcilar/uygulamaDurumu';
import { YuklemeHatasi } from '@/ortak/yardimcilar/YuklemeHatasi';
import { useUzakVeri } from '@/ortak/yardimcilar/useUzakVeri';
import { useNobetci } from '@/ortak/yardimcilar/useNobetci';
import {
  kanalEtiketleri,
  siparisleriFiltrele,
  kisaParaBicimle,
  tamSayiBicimle,
  yuzdeBicimle,
  siparisFiltreleriniOku,
  BASVURU_TARIHI,
  bolgeEtiketleri,
  siparisleriOzetle,
  siparisFiltreleriniYaz,
  type Siparis,
  type SiparisFiltreleri,
} from '@perf-lab/veri';
import {
  CubukListesi,
  GostergeKarti,
  CizgiGrafik,
  SayfaBasligi,
  Bolme,
  IskeletIzgara,
  DurumIletisi,
} from '@perf-lab/arayuz';
import _ from 'lodash';
import { useState } from 'react';
import { useSearchParams } from 'react-router';

const SAYFA_BOYUTU = 300;

function toplamlarinaGore(siparisler: readonly Siparis[], anahtar: 'bolge' | 'kanal') {
  const etiketler: Record<string, string> = anahtar === 'bolge' ? bolgeEtiketleri : kanalEtiketleri;
  return _.chain(siparisler)
    .filter(({ durum: durum }) => durum !== 'iptal')
    .groupBy(anahtar)
    .map((grup, kimlik) => ({
      kimlik,
      etiket: etiketler[kimlik] ?? kimlik,
      deger: _.sumBy(grup, 'toplam'),
    }))
    .orderBy('deger', 'desc')
    .value();
}

export function PanoSayfasi() {
  const [aramaParametreleri, aramaParametreleriniAyarla] = useSearchParams();
  const { gorunurSiparisler, gorunurSiparisleriAyarla } = useUygulamaDurumu();
  const siparisler = useUzakVeri(siparisleriYukle);
  const [filtreler, filtreleriAyarla] = useState(() => siparisFiltreleriniOku(aramaParametreleri));
  const nobetciRef = useNobetci(() => gorunurSiparisleriAyarla(gorunurSiparisler + SAYFA_BOYUTU));

  const filtreleriDegistir = (yama: Partial<SiparisFiltreleri>) => {
    gorunurSiparisleriAyarla(SAYFA_BOYUTU);
    filtreleriAyarla({ ...filtreler, ...yama });
    aramaParametreleriniAyarla(siparisFiltreleriniYaz({ ...filtreler, ...yama }), {
      replace: true,
    });
  };

  if (siparisler.durum === 'hata')
    return <YuklemeHatasi yenidenDenenince={siparisler.yenidenDene} />;

  const ust = <SayfaBasligi baslik="Siparişler" ozet="Son bir yılın 50.000 siparişi" />;

  if (siparisler.durum === 'yukleniyor') {
    return (
      <>
        {ust}
        <IskeletIzgara
          adet={4}
          etiket="Siparişler yükleniyor"
          className="grid grid-cols-2 gap-4 lg:grid-cols-4"
          ogeSinifi="h-28"
        />
      </>
    );
  }

  const eslesmeler = siparisleriFiltrele(siparisler.veri, filtreler, BASVURU_TARIHI);
  const ozet = siparisleriOzetle(eslesmeler, filtreler.donem, BASVURU_TARIHI);
  const gorunur = eslesmeler.slice(0, gorunurSiparisler);

  return (
    <>
      {ust}
      <SiparisFiltreAlanlari filtreler={filtreler} onChange={filtreleriDegistir} />
      <div className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-cizgi bg-cizgi lg:grid-cols-4">
        <GostergeKarti etiket="Ciro" deger={kisaParaBicimle(ozet.ciro)} ayrinti="iptaller hariç" />
        <GostergeKarti
          etiket="Sipariş"
          deger={tamSayiBicimle(ozet.siparisSayisi)}
          ayrinti="seçili dönem"
        />
        <GostergeKarti
          etiket="Ortalama sepet"
          deger={kisaParaBicimle(ozet.ortalamaSiparis)}
          ayrinti="sipariş başına"
        />
        <GostergeKarti
          etiket="İptal oranı"
          deger={yuzdeBicimle(ozet.iptalOrani)}
          ayrinti="adet bazlı"
        />
      </div>
      <div className="mb-4 grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <Bolme baslik="Ciro akışı" not="₺ / dönem">
          <CizgiGrafik
            noktalar={ozet.seri}
            degerBicimle={kisaParaBicimle}
            aciklama="Dönem bazında ciro"
          />
        </Bolme>
        <Bolme baslik="Bölge">
          <CubukListesi
            veri={toplamlarinaGore(eslesmeler, 'bolge')}
            degerBicimle={kisaParaBicimle}
            etiket="Bölgelere göre ciro"
          />
        </Bolme>
        <Bolme baslik="Kanal">
          <CubukListesi
            veri={toplamlarinaGore(eslesmeler, 'kanal')}
            degerBicimle={kisaParaBicimle}
            etiket="Kanallara göre ciro"
          />
        </Bolme>
      </div>
      <Bolme baslik="Sipariş tablosu" not={`${tamSayiBicimle(eslesmeler.length)} kayıt`} bosalt>
        {eslesmeler.length === 0 ? (
          <DurumIletisi
            baslik="Eşleşen sipariş yok"
            aciklama="Dönemi genişletmeyi ya da aramayı temizlemeyi dene."
          />
        ) : (
          <div
            role="region"
            aria-label="Sipariş listesi"
            tabIndex={0}
            className="h-[30rem] overflow-auto"
          >
            <div role="table" aria-label="Siparişler" aria-rowcount={eslesmeler.length + 1}>
              <SiparisBasligi />
              {gorunur.map((siparis) => (
                <SiparisSatiri key={siparis.kimlik} siparis={siparis} />
              ))}
            </div>
            {gorunur.length < eslesmeler.length ? <div ref={nobetciRef} className="h-10" /> : null}
          </div>
        )}
      </Bolme>
    </>
  );
}
