import {
  ayarlariUygula,
  olcumleriAc,
  ayarlariOku,
  derinBaglantiyiGeriYukle,
} from '@perf-lab/arayuz';
import { sorguIstemcisiOlustur } from '@/ortak/yardimcilar/sorguIstemcisi';
import { QueryClientProvider } from '@tanstack/react-query';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { sayfaOnGetirmeleriniKaydet, ilkSayfayiBaslat } from './sayfaModulleri';
import { rotaAgaci } from './yonlendirici';
import './stiller.css';

const tabanYolu = import.meta.env.BASE_URL;

ayarlariUygula(ayarlariOku());
derinBaglantiyiGeriYukle(tabanYolu);
olcumleriAc();

const sorguIstemcisi = sorguIstemcisiOlustur();
sayfaOnGetirmeleriniKaydet(sorguIstemcisi);
ilkSayfayiBaslat(
  sorguIstemcisi,
  window.location.pathname.slice(tabanYolu.length - 1),
  window.location.search,
);

const kap = document.getElementById('kok');
if (!kap) throw new Error('Kök öğe bulunamadı');

createRoot(kap).render(
  <QueryClientProvider client={sorguIstemcisi}>
    <RouterProvider router={createBrowserRouter(rotaAgaci, { basename: tabanYolu })} />
  </QueryClientProvider>,
);
