import {
  ayarlariUygula,
  olcumleriAc,
  ayarlariOku,
  derinBaglantiyiGeriYukle,
} from '@perf-lab/arayuz';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { UygulamaDurumu } from './UygulamaDurumu';
import { rotaAgaci } from './yonlendirici';
import './stiller.css';

const tabanYolu = import.meta.env.BASE_URL;

ayarlariUygula(ayarlariOku());
derinBaglantiyiGeriYukle(tabanYolu);
olcumleriAc();

const kap = document.getElementById('kok');
if (!kap) throw new Error('Kök öğe bulunamadı');

createRoot(kap).render(
  <UygulamaDurumu>
    <RouterProvider router={createBrowserRouter(rotaAgaci, { basename: tabanYolu })} />
  </UygulamaDurumu>,
);
