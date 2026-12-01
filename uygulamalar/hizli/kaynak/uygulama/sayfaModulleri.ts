import {
  siparisKumesiSorgusu,
  siparisSayfasiSorgusu,
  siparisOzetiSorgusu,
} from '@/varliklar/siparis/sorgular';
import { urunlerSorgusu } from '@/varliklar/urun/sorgular';
import { onGetirmeKaydet, type SayfaAdi } from '@/ortak/yardimcilar/sayfaOnGetirme';
import { varsayilanSiparisFiltreleri, siparisFiltreleriniOku } from '@perf-lab/veri';
import type { QueryClient } from '@tanstack/react-query';

export const sayfaModulleri = {
  katalog: () => import('@/sayfalar/katalog/KatalogSayfasi'),
  urun: () => import('@/sayfalar/urun/UrunSayfasi'),
  pano: () => import('@/sayfalar/pano/PanoSayfasi'),
  hesaplama: () => import('@/sayfalar/hesaplama/HesaplamaSayfasi'),
  ayarlar: () => import('@/sayfalar/ayarlar/AyarlarSayfasi'),
};

function sayfaVerisi(istemci: QueryClient, arama: string): Record<SayfaAdi, () => void> {
  const urunleriYukle = () => istemci.prefetchQuery(urunlerSorgusu);
  const siparisFiltreleri = arama
    ? siparisFiltreleriniOku(new URLSearchParams(arama))
    : varsayilanSiparisFiltreleri;
  return {
    katalog: urunleriYukle,
    urun: urunleriYukle,
    pano: () => {
      istemci.prefetchQuery(siparisOzetiSorgusu(siparisFiltreleri));
      istemci.prefetchQuery(siparisSayfasiSorgusu(siparisFiltreleri, 0));
    },
    hesaplama: () => istemci.prefetchQuery(siparisKumesiSorgusu),
    ayarlar: () => undefined,
  };
}

export function sayfaOnGetirmeleriniKaydet(istemci: QueryClient) {
  const veri = sayfaVerisi(istemci, '');
  (Object.keys(sayfaModulleri) as SayfaAdi[]).forEach((sayfa) =>
    onGetirmeKaydet(sayfa, () => {
      sayfaModulleri[sayfa]().catch(() => undefined);
      veri[sayfa]();
    }),
  );
}

function yolunSayfasi(yol: string): SayfaAdi | undefined {
  const [bolum = ''] = yol.split('/').filter(Boolean);
  const sayfalar: Record<string, SayfaAdi> = {
    '': 'katalog',
    urunler: 'urun',
    pano: 'pano',
    hesaplama: 'hesaplama',
    ayarlar: 'ayarlar',
  };
  return sayfalar[bolum];
}

export function ilkSayfayiBaslat(istemci: QueryClient, yol: string, arama: string) {
  const sayfa = yolunSayfasi(yol);
  if (!sayfa) return;
  sayfaModulleri[sayfa]().catch(() => undefined);
  sayfaVerisi(istemci, arama)[sayfa]();
}
