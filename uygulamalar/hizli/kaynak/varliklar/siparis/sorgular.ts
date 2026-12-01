import type { SiparisFiltreleri } from '@perf-lab/veri';
import { keepPreviousData, queryOptions } from '@tanstack/react-query';
import { analiz } from './analiz/analizIstemcisi';

export const SIPARIS_SAYFA_BOYUTU = 100;

export const siparisKumesiSorgusu = queryOptions({
  queryKey: ['siparisler', 'veriKumesi'],
  queryFn: () => analiz.hazirla(),
});

export const siparisOzetiSorgusu = (filtreler: SiparisFiltreleri) =>
  queryOptions({
    queryKey: ['siparisler', 'ozet', filtreler],
    queryFn: () => analiz.ozetle(filtreler),
    placeholderData: keepPreviousData,
  });

export const siparisSayfasiSorgusu = (filtreler: SiparisFiltreleri, sayfa: number) =>
  queryOptions({
    queryKey: ['siparisler', 'sayfa', filtreler, sayfa],
    queryFn: () => analiz.sayfayiOku(filtreler, sayfa * SIPARIS_SAYFA_BOYUTU, SIPARIS_SAYFA_BOYUTU),
  });
