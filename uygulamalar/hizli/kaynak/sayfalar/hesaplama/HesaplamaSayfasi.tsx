import { analiz } from '@/varliklar/siparis/analiz/analizIstemcisi';
import type { GruplamaCiktisi } from '@/varliklar/siparis/analiz/analizArayuzu';
import { siparisKumesiSorgusu } from '@/varliklar/siparis/sorgular';
import { GruplamaDenetimleri } from '@/ozellikler/siparis-gruplama/GruplamaDenetimleri';
import { GruplamaSonucu } from '@/ozellikler/siparis-gruplama/GruplamaSonucu';
import { YuklemeHatasi } from '@/ortak/yardimcilar/YuklemeHatasi';
import { tamSayiBicimle, type GruplamaBoyutu, type OrneklemeSayisi } from '@perf-lab/veri';
import { Rozet, SayfaBasligi, IskeletIzgara, DurumIletisi } from '@perf-lab/arayuz';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

type GruplamaKosusu =
  { durum: 'bosta' | 'calisiyor' | 'basarisiz' } | { durum: 'bitti'; cikti: GruplamaCiktisi };

function GruplamaIskeleti({ etiket }: { etiket: string }) {
  return (
    <IskeletIzgara
      adet={2}
      etiket={etiket}
      className="grid gap-4 xl:grid-cols-2"
      ogeSinifi="h-72"
    />
  );
}

function GruplamaCiktisiGorunumu({
  kosu,
  yenidenDenenince,
}: {
  kosu: GruplamaKosusu;
  yenidenDenenince: () => void;
}) {
  if (kosu.durum === 'calisiyor') return <GruplamaIskeleti etiket="Hesaplanıyor" />;
  if (kosu.durum === 'basarisiz') return <YuklemeHatasi yenidenDenenince={yenidenDenenince} />;
  if (kosu.durum === 'bitti') return <GruplamaSonucu rapor={kosu.cikti.rapor} />;
  return (
    <DurumIletisi
      simge="hesaplama"
      baslik="Henüz sonuç yok"
      aciklama="Boyutu ve tekrar sayısını seçip hesaplamayı başlat."
    />
  );
}

export default function HesaplamaSayfasi() {
  const veriKumesi = useQuery(siparisKumesiSorgusu);
  const [boyut, boyutuAyarla] = useState<GruplamaBoyutu>('kategori');
  const [ornekleme, orneklemeyiAyarla] = useState<OrneklemeSayisi>('200');
  const [kosu, kosuyuAyarla] = useState<GruplamaKosusu>({ durum: 'bosta' });

  const basla = async () => {
    kosuyuAyarla({ durum: 'calisiyor' });
    try {
      const cikti = await analiz.grup({ boyut, ornekleme: Number(ornekleme) });
      kosuyuAyarla({ durum: 'bitti', cikti });
    } catch {
      kosuyuAyarla({ durum: 'basarisiz' });
    }
  };

  if (veriKumesi.isError) return <YuklemeHatasi yenidenDenenince={() => veriKumesi.refetch()} />;

  return (
    <>
      <SayfaBasligi
        baslik="Hesaplama"
        ozet="Siparişleri grupla, ortalamanın güven aralığını yeniden örnekleyerek hesapla"
        eylemler={
          kosu.durum === 'bitti' ? (
            <Rozet ton="surum">{tamSayiBicimle(kosu.cikti.sure)} ms, arka plan</Rozet>
          ) : null
        }
      />
      <GruplamaDenetimleri
        boyut={boyut}
        ornekleme={ornekleme}
        calisiyorMu={kosu.durum === 'calisiyor'}
        boyutDegisince={boyutuAyarla}
        orneklemeDegisince={orneklemeyiAyarla}
        calistirilinca={basla}
      />
      {veriKumesi.isPending ? (
        <GruplamaIskeleti etiket="Veri kümesi yükleniyor" />
      ) : (
        <GruplamaCiktisiGorunumu kosu={kosu} yenidenDenenince={basla} />
      )}
    </>
  );
}
