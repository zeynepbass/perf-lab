import { applySettings, exposeMetrics, readSettings, restoreDeepLink } from '@perf-lab/ui';
import { createQueryClient } from '@/shared/lib/queryClient';
import { QueryClientProvider } from '@tanstack/react-query';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { registerPagePrefetches, startInitialPage } from './pageModules';
import { routeTree } from './router';
import './styles.css';

const basePath = import.meta.env.BASE_URL;

applySettings(readSettings());
restoreDeepLink(basePath);
exposeMetrics();

const queryClient = createQueryClient();
registerPagePrefetches(queryClient);
startInitialPage(
  queryClient,
  window.location.pathname.slice(basePath.length - 1),
  window.location.search,
);

const container = document.getElementById('root');
if (!container) throw new Error('Kök öğe bulunamadı');

createRoot(container).render(
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={createBrowserRouter(routeTree, { basename: basePath })} />
  </QueryClientProvider>,
);
