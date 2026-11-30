import { applySettings, exposeMetrics, readSettings, restoreDeepLink } from '@perf-lab/ui';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { AppState } from './AppState';
import { routeTree } from './router';
import './styles.css';

const basePath = import.meta.env.BASE_URL;

applySettings(readSettings());
restoreDeepLink(basePath);
exposeMetrics();

const container = document.getElementById('root');
if (!container) throw new Error('Kök öğe bulunamadı');

createRoot(container).render(
  <AppState>
    <RouterProvider router={createBrowserRouter(routeTree, { basename: basePath })} />
  </AppState>,
);
