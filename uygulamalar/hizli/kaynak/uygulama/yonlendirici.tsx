import { BulunamadiSayfasi } from '@/sayfalar/bulunamadi/BulunamadiSayfasi';
import { rotaKaliplari } from '@/ortak/yapilandirma/rotalar';
import { lazy } from 'react';
import type { RouteObject } from 'react-router';
import { UygulamaDuzeni } from './UygulamaDuzeni';
import { sayfaModulleri } from './sayfaModulleri';

const KatalogSayfasi = lazy(sayfaModulleri.katalog);
const UrunSayfasi = lazy(sayfaModulleri.urun);
const PanoSayfasi = lazy(sayfaModulleri.pano);
const HesaplamaSayfasi = lazy(sayfaModulleri.hesaplama);
const AyarlarSayfasi = lazy(sayfaModulleri.ayarlar);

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
