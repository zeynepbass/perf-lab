import { KatalogSayfasi } from '@/sayfalar/katalog/KatalogSayfasi';
import { HesaplamaSayfasi } from '@/sayfalar/hesaplama/HesaplamaSayfasi';
import { PanoSayfasi } from '@/sayfalar/pano/PanoSayfasi';
import { BulunamadiSayfasi } from '@/sayfalar/bulunamadi/BulunamadiSayfasi';
import { UrunSayfasi } from '@/sayfalar/urun/UrunSayfasi';
import { AyarlarSayfasi } from '@/sayfalar/ayarlar/AyarlarSayfasi';
import { rotaKaliplari } from '@/ortak/yapilandirma/rotalar';
import type { RouteObject } from 'react-router';
import { UygulamaDuzeni } from './UygulamaDuzeni';

export const rotaAgaci: RouteObject[] = [
  {
    element: <UygulamaDuzeni />,
    children: [
      { path: rotaKaliplari.katalog, element: <KatalogSayfasi /> },
      { path: rotaKaliplari.urun, element: <UrunSayfasi /> },
      { path: rotaKaliplari.pano, element: <PanoSayfasi /> },
      { path: rotaKaliplari.hesaplama, element: <HesaplamaSayfasi /> },
      { path: rotaKaliplari.ayarlar, element: <AyarlarSayfasi /> },
      { path: '*', element: <BulunamadiSayfasi /> },
    ],
  },
];
