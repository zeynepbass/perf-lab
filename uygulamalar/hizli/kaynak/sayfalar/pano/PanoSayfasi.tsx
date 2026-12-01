import { siparisOzetiSorgusu } from '@/varliklar/siparis/sorgular';
import { SiparisFiltreAlanlari } from '@/ozellikler/siparis-filtreleri/SiparisFiltreAlanlari';
import { SanalSiparisTablosu } from '@/ozellikler/siparis-tablosu/SanalSiparisTablosu';
import { YuklemeHatasi } from '@/ortak/yardimcilar/YuklemeHatasi';
import { useAdresFiltreleri } from '@/ortak/yardimcilar/useAdresFiltreleri';
import {
  kisaParaBicimle,
  tamSayiBicimle,
  yuzdeBicimle,
  siparisFiltreleriniOku,
  siparisFiltreleriniYaz,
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
import { useQuery } from '@tanstack/react-query';

const filtreCevirici = { oku: siparisFiltreleriniOku, yaz: siparisFiltreleriniYaz };

export default function PanoSayfasi() {
  const { filtreler, filtreleriDegistir } = useAdresFiltreleri(filtreCevirici);
  const ozet = useQuery(siparisOzetiSorgusu(filtreler));

  if (ozet.isError) return <YuklemeHatasi yenidenDenenince={() => ozet.refetch()} />;

  const ust = <SayfaBasligi baslik="Siparişler" ozet="Son bir yılın 50.000 siparişi" />;

  if (ozet.isPending) {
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

  return (
    <>
      {ust}
      <SiparisFiltreAlanlari filtreler={filtreler} onChange={filtreleriDegistir} />
      <div className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-cizgi bg-cizgi lg:grid-cols-4">
        <GostergeKarti
          etiket="Ciro"
          deger={kisaParaBicimle(ozet.data.ciro)}
          ayrinti="iptaller hariç"
        />
        <GostergeKarti
          etiket="Sipariş"
          deger={tamSayiBicimle(ozet.data.siparisSayisi)}
          ayrinti="seçili dönem"
        />
        <GostergeKarti
          etiket="Ortalama sepet"
          deger={kisaParaBicimle(ozet.data.ortalamaSiparis)}
          ayrinti="sipariş başına"
        />
        <GostergeKarti
          etiket="İptal oranı"
          deger={yuzdeBicimle(ozet.data.iptalOrani)}
          ayrinti="adet bazlı"
        />
      </div>
      <div className="mb-4 grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <Bolme baslik="Ciro akışı" not="₺ / dönem">
          <CizgiGrafik
            noktalar={ozet.data.seri}
            degerBicimle={kisaParaBicimle}
            aciklama="Dönem bazında ciro"
          />
        </Bolme>
        <Bolme baslik="Bölge">
          <CubukListesi
            veri={ozet.data.bolgeler}
            degerBicimle={kisaParaBicimle}
            etiket="Bölgelere göre ciro"
          />
        </Bolme>
        <Bolme baslik="Kanal">
          <CubukListesi
            veri={ozet.data.channels}
            degerBicimle={kisaParaBicimle}
            etiket="Kanallara göre ciro"
          />
        </Bolme>
      </div>
      <Bolme
        baslik="Sipariş tablosu"
        not={`${tamSayiBicimle(ozet.data.siparisSayisi)} kayıt`}
        bosalt
      >
        {ozet.data.siparisSayisi === 0 ? (
          <DurumIletisi
            baslik="Eşleşen sipariş yok"
            aciklama="Dönemi genişletmeyi ya da aramayı temizlemeyi dene."
          />
        ) : (
          <SanalSiparisTablosu filtreler={filtreler} toplam={ozet.data.siparisSayisi} />
        )}
      </Bolme>
    </>
  );
}
