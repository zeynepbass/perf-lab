import { siparisleriYukle } from '@/varliklar/siparis/api';
import { urunleriYukle } from '@/varliklar/urun/api';
import { GruplamaDenetimleri } from '@/ozellikler/siparis-gruplama/GruplamaDenetimleri';
import { GruplamaSonucu } from '@/ozellikler/siparis-gruplama/GruplamaSonucu';
import { YuklemeHatasi } from '@/ortak/yardimcilar/YuklemeHatasi';
import { useUzakVeri } from '@/ortak/yardimcilar/useUzakVeri';
import {
  tamSayiBicimle,
  siparisleriGrupla,
  type GruplamaBoyutu,
  type GruplamaRaporu,
  type OrneklemeSayisi,
} from '@perf-lab/veri';
import { Rozet, SayfaBasligi, IskeletIzgara, DurumIletisi } from '@perf-lab/arayuz';
import { useState } from 'react';

async function veriKumesiniYukle() {
  const siparisler = await siparisleriYukle();
  const urunler = await urunleriYukle();
  return { siparisler, urunler };
}

export function HesaplamaSayfasi() {
  const veriKumesi = useUzakVeri(veriKumesiniYukle);
  const [boyut, boyutuAyarla] = useState<GruplamaBoyutu>('kategori');
  const [ornekleme, orneklemeyiAyarla] = useState<OrneklemeSayisi>('200');
  const [cikti, ciktiyiAyarla] = useState<{ rapor: GruplamaRaporu; sure: number } | null>(null);

  const kosu = () => {
    if (!veriKumesi.veri) return;
    const baslangicZamani = performance.now();
    const rapor = siparisleriGrupla(veriKumesi.veri.siparisler, veriKumesi.veri.urunler, {
      boyut,
      ornekleme: Number(ornekleme),
    });
    ciktiyiAyarla({ rapor, sure: performance.now() - baslangicZamani });
  };

  if (veriKumesi.durum === 'hata')
    return <YuklemeHatasi yenidenDenenince={veriKumesi.yenidenDene} />;

  return (
    <>
      <SayfaBasligi
        baslik="Hesaplama"
        ozet="Siparişleri grupla, ortalamanın güven aralığını yeniden örnekleyerek hesapla"
        eylemler={
          cikti ? (
            <Rozet ton="surum">{tamSayiBicimle(cikti.sure)} ms, ana iş parçacığı</Rozet>
          ) : null
        }
      />
      <GruplamaDenetimleri
        boyut={boyut}
        ornekleme={ornekleme}
        calisiyorMu={false}
        boyutDegisince={boyutuAyarla}
        orneklemeDegisince={orneklemeyiAyarla}
        calistirilinca={kosu}
      />
      {veriKumesi.durum === 'yukleniyor' ? (
        <IskeletIzgara
          adet={2}
          etiket="Veri kümesi yükleniyor"
          className="grid gap-4 xl:grid-cols-2"
          ogeSinifi="h-72"
        />
      ) : cikti ? (
        <GruplamaSonucu rapor={cikti.rapor} />
      ) : (
        <DurumIletisi
          simge="hesaplama"
          baslik="Henüz sonuç yok"
          aciklama="Boyutu ve tekrar sayısını seçip hesaplamayı başlat."
        />
      )}
    </>
  );
}
