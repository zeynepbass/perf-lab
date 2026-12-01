import { uygulamaTestleriniTanimla } from '../../../../testler/butunlesik/uygulamaTestleri';
import { UygulamaDurumu } from './UygulamaDurumu';
import { rotaAgaci } from './yonlendirici';

uygulamaTestleriniTanimla({ ad: 'yavas', rotaAgaci, saglayicilariOlustur: () => UygulamaDurumu });
