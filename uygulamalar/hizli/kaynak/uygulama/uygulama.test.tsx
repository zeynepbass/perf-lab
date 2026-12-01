import { analiziSifirla } from '@/varliklar/siparis/analiz/analizIstemcisi';
import { useFavoriler } from '@/varliklar/urun/favoriler';
import { sorguIstemcisiOlustur } from '@/ortak/yardimcilar/sorguIstemcisi';
import { QueryClientProvider } from '@tanstack/react-query';
import { uygulamaTestleriniTanimla } from '../../../../testler/butunlesik/uygulamaTestleri';
import { rotaAgaci } from './yonlendirici';

uygulamaTestleriniTanimla({
  ad: 'hizli',
  rotaAgaci,
  saglayicilariOlustur: () => {
    analiziSifirla();
    useFavoriler.setState({ kimlikler: new Set() });
    const istemci = sorguIstemcisiOlustur();
    return function Saglayicilar({ children }) {
      return <QueryClientProvider client={istemci}>{children}</QueryClientProvider>;
    };
  },
});
