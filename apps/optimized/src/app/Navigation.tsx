import { routes } from '@/shared/config/routes';
import { prefetchHandlers, type PageName } from '@/shared/lib/pagePrefetch';
import { Icon, navItemStyles, type IconName } from '@perf-lab/ui';
import { memo } from 'react';
import { NavLink } from 'react-router';
import { FavoriteCount } from './FavoriteCount';

const items: readonly { page: PageName; to: string; label: string; icon: IconName }[] = [
  { page: 'catalog', to: routes.catalog, label: 'Katalog', icon: 'catalog' },
  { page: 'dashboard', to: routes.dashboard, label: 'Siparişler', icon: 'dashboard' },
  { page: 'compute', to: routes.compute, label: 'Hesaplama', icon: 'compute' },
  { page: 'settings', to: routes.settings, label: 'Ayarlar', icon: 'settings' },
];

export const Navigation = memo(function Navigation() {
  return items.map(({ page, to, label, icon }) => (
    <NavLink
      key={to}
      to={to}
      end={to === routes.catalog}
      className={navItemStyles}
      {...prefetchHandlers(page)}
    >
      <Icon name={icon} />
      <span>{label}</span>
      {to === routes.catalog ? <FavoriteCount /> : null}
    </NavLink>
  ));
});
