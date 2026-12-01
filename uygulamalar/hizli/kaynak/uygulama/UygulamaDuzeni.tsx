import { UygulamaCercevesi, Marka, HataSiniri, CizimSondasi } from '@perf-lab/arayuz';
import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Gezinme } from './Gezinme';
import { SayfaYedegi } from './SayfaYedegi';

export function UygulamaDuzeni() {
  const { pathname, search: arama } = useLocation();

  return (
    <CizimSondasi kimlik="uygulama-duzeni">
      <UygulamaCercevesi
        surum="hizli"
        kardesAdresi={`${__KARDES_TABANI__}${pathname.slice(1)}${arama}`}
        marka={<Marka />}
        gezinme={<Gezinme />}
      >
        <HataSiniri key={pathname}>
          <Suspense fallback={<SayfaYedegi />}>
            <Outlet />
          </Suspense>
        </HataSiniri>
      </UygulamaCercevesi>
    </CizimSondasi>
  );
}
