import { rotalar } from '@/ortak/yapilandirma/rotalar';
import { onGetirmeIsleyicileri, type SayfaAdi } from '@/ortak/yardimcilar/sayfaOnGetirme';
import { Simge, gezinmeOgesiStilleri, type SimgeAdi } from '@perf-lab/arayuz';
import { memo } from 'react';
import { NavLink } from 'react-router';
import { FavoriSayisi } from './FavoriSayisi';

const maddeler: readonly { sayfa: SayfaAdi; bitis: string; etiket: string; simge: SimgeAdi }[] = [
  { sayfa: 'katalog', bitis: rotalar.katalog, etiket: 'Katalog', simge: 'katalog' },
  { sayfa: 'pano', bitis: rotalar.pano, etiket: 'Siparişler', simge: 'pano' },
  { sayfa: 'hesaplama', bitis: rotalar.hesaplama, etiket: 'Hesaplama', simge: 'hesaplama' },
  { sayfa: 'ayarlar', bitis: rotalar.ayarlar, etiket: 'Ayarlar', simge: 'ayarlar' },
];

export const Gezinme = memo(function Gezinme() {
  return maddeler.map(({ sayfa, bitis, etiket, simge }) => (
    <NavLink
      key={bitis}
      to={bitis}
      end={bitis === rotalar.katalog}
      className={gezinmeOgesiStilleri}
      {...onGetirmeIsleyicileri(sayfa)}
    >
      <Simge ad={simge} />
      <span>{etiket}</span>
      {bitis === rotalar.katalog ? <FavoriSayisi /> : null}
    </NavLink>
  ));
});
