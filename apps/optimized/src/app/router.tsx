import { NotFoundPage } from '@/pages/not-found/NotFoundPage';
import { routePatterns } from '@/shared/config/routes';
import { lazy } from 'react';
import type { RouteObject } from 'react-router';
import { AppLayout } from './AppLayout';
import { pageModules } from './pageModules';

const CatalogPage = lazy(pageModules.catalog);
const ProductPage = lazy(pageModules.product);
const DashboardPage = lazy(pageModules.dashboard);
const ComputePage = lazy(pageModules.compute);
const SettingsPage = lazy(pageModules.settings);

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
