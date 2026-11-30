import { routes } from '@/shared/config/routes';
import { Icon, navItemStyles, type IconName } from '@perf-lab/ui';
import { memo } from 'react';
import { NavLink } from 'react-router';
import { FavoriteCount } from './FavoriteCount';

const items: readonly { to: string; label: string; icon: IconName }[] = [
  { to: routes.catalog, label: 'Katalog', icon: 'catalog' },
  { to: routes.dashboard, label: 'Siparişler', icon: 'dashboard' },
  { to: routes.compute, label: 'Hesaplama', icon: 'compute' },
  { to: routes.settings, label: 'Ayarlar', icon: 'settings' },
];

export const Navigation = memo(function Navigation() {
  return items.map(({ to, label, icon }) => (
    <NavLink key={to} to={to} end={to === routes.catalog} className={navItemStyles}>
      <Icon name={icon} />
      <span>{label}</span>
      {to === routes.catalog ? <FavoriteCount /> : null}
    </NavLink>
  ));
});
