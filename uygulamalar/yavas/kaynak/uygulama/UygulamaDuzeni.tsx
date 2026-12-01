import { rotalar } from '@/ortak/yapilandirma/rotalar';
import { useUygulamaDurumu } from '@/ortak/yardimcilar/uygulamaDurumu';
import {
  UygulamaCercevesi,
  Marka,
  HataSiniri,
  Simge,
  gezinmeOgesiStilleri,
  CizimSondasi,
  type SimgeAdi,
} from '@perf-lab/arayuz';
import { NavLink, Outlet, useLocation } from 'react-router';

export function UygulamaDuzeni() {
  const { favoriler } = useUygulamaDurumu();
  const { pathname, search: arama } = useLocation();

  const maddeler: { bitis: string; etiket: string; simge: SimgeAdi }[] = [
    { bitis: rotalar.katalog, etiket: 'Katalog', simge: 'katalog' },
    { bitis: rotalar.pano, etiket: 'Siparişler', simge: 'pano' },
    { bitis: rotalar.hesaplama, etiket: 'Hesaplama', simge: 'hesaplama' },
    { bitis: rotalar.ayarlar, etiket: 'Ayarlar', simge: 'ayarlar' },
  ];

  return (
    <CizimSondasi kimlik="uygulama-duzeni">
      <UygulamaCercevesi
        surum="yavas"
        kardesAdresi={`${__KARDES_TABANI__}${pathname.slice(1)}${arama}`}
        marka={<Marka />}
        gezinme={
          <>
            {maddeler.map(({ bitis, etiket, simge }) => (
              <NavLink
                key={bitis}
                to={bitis}
                end={bitis === rotalar.katalog}
                className={gezinmeOgesiStilleri}
              >
                <Simge ad={simge} />
                <span>{etiket}</span>
                {bitis === rotalar.katalog && favoriler.length > 0 ? (
                  <span className="gosterge ml-auto hidden text-xs text-surum-metin lg:inline">
                    {favoriler.length} favori
                  </span>
                ) : null}
              </NavLink>
            ))}
          </>
        }
      >
        <HataSiniri key={pathname}>
          <Outlet />
        </HataSiniri>
      </UygulamaCercevesi>
    </CizimSondasi>
  );
}
