import { siparisSayfasiSorgusu } from '@/varliklar/siparis/sorgular';
import type { SiparisFiltreleri } from '@perf-lab/veri';
import { useQueries } from '@tanstack/react-query';
import { siparisiBul, araliktakiSayfalar } from './siparisSayfalama';

export function useSiparisSayfalari(filtreler: SiparisFiltreleri, ilk: number, sonuncu: number) {
  const sayfalar = araliktakiSayfalar(ilk, sonuncu);
  const sonuclar = useQueries({
    queries: sayfalar.map((sayfa) => siparisSayfasiSorgusu(filtreler, sayfa)),
  });

  return (sira: number) => {
    const { sayfa, yer } = siparisiBul(sira);
    return sonuclar[sayfalar.indexOf(sayfa)]?.data?.[yer];
  };
}
