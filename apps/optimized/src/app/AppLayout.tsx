import { routes } from '@/shared/config/routes';
import { useAppState } from '@/shared/lib/appState';
import {
  AppFrame,
  Brand,
  ErrorBoundary,
  Icon,
  navItemStyles,
  RenderProbe,
  type IconName,
} from '@perf-lab/ui';
import { Suspense } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router';
import { PageFallback } from './PageFallback';

export function AppLayout() {
  const { favorites } = useAppState();
  const { pathname, search } = useLocation();

  const items: { to: string; label: string; icon: IconName }[] = [
    { to: routes.catalog, label: 'Katalog', icon: 'catalog' },
    { to: routes.dashboard, label: 'Siparişler', icon: 'dashboard' },
    { to: routes.compute, label: 'Hesaplama', icon: 'compute' },
    { to: routes.settings, label: 'Ayarlar', icon: 'settings' },
  ];

  return (
    <RenderProbe id="app-layout">
      <AppFrame
        variant="optimized"
        siblingHref={`${__SIBLING_BASE__}${pathname.slice(1)}${search}`}
        brand={<Brand />}
        navigation={
          <>
            {items.map(({ to, label, icon }) => (
              <NavLink key={to} to={to} end={to === routes.catalog} className={navItemStyles}>
                <Icon name={icon} />
                <span>{label}</span>
                {to === routes.catalog && favorites.length > 0 ? (
                  <span className="readout ml-auto hidden text-xs text-variant-text lg:inline">
                    {favorites.length} favori
                  </span>
                ) : null}
              </NavLink>
            ))}
          </>
        }
      >
        <ErrorBoundary key={pathname}>
          <Suspense fallback={<PageFallback />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </AppFrame>
    </RenderProbe>
  );
}
