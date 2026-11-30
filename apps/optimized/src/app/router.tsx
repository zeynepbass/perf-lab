import { NotFoundPage } from '@/pages/not-found/NotFoundPage';
import { routePatterns } from '@/shared/config/routes';
import { lazy } from 'react';
import type { RouteObject } from 'react-router';
import { AppLayout } from './AppLayout';

const CatalogPage = lazy(() => import('@/pages/catalog/CatalogPage'));
const ProductPage = lazy(() => import('@/pages/product/ProductPage'));
const DashboardPage = lazy(() => import('@/pages/dashboard/DashboardPage'));
const ComputePage = lazy(() => import('@/pages/compute/ComputePage'));
const SettingsPage = lazy(() => import('@/pages/settings/SettingsPage'));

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
