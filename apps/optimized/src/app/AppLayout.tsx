import { AppFrame, Brand, ErrorBoundary, RenderProbe } from '@perf-lab/ui';
import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Navigation } from './Navigation';
import { PageFallback } from './PageFallback';

export function AppLayout() {
  const { pathname, search } = useLocation();

  return (
    <RenderProbe id="app-layout">
      <AppFrame
        variant="optimized"
        siblingHref={`${__SIBLING_BASE__}${pathname.slice(1)}${search}`}
        brand={<Brand />}
        navigation={<Navigation />}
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
