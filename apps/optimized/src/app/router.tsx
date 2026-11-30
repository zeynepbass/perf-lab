import { CatalogPage } from '@/pages/catalog/CatalogPage';
import { ComputePage } from '@/pages/compute/ComputePage';
import { DashboardPage } from '@/pages/dashboard/DashboardPage';
import { NotFoundPage } from '@/pages/not-found/NotFoundPage';
import { ProductPage } from '@/pages/product/ProductPage';
import { SettingsPage } from '@/pages/settings/SettingsPage';
import { routePatterns } from '@/shared/config/routes';
import type { RouteObject } from 'react-router';
import { AppLayout } from './AppLayout';

export const routeTree: RouteObject[] = [
  {
    element: <AppLayout />,
    children: [
      { path: routePatterns.catalog, element: <CatalogPage /> },
      { path: routePatterns.product, element: <ProductPage /> },
      { path: routePatterns.dashboard, element: <DashboardPage /> },
      { path: routePatterns.compute, element: <ComputePage /> },
      { path: routePatterns.settings, element: <SettingsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
