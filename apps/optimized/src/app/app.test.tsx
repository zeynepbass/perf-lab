import { resetAnalytics } from '@/entities/order/analytics/analyticsClient';
import { useFavorites } from '@/entities/product/favorites';
import { createQueryClient } from '@/shared/lib/queryClient';
import { QueryClientProvider } from '@tanstack/react-query';
import { defineAppSuite } from '../../../../tests/integration/appSuite';
import { routeTree } from './router';

defineAppSuite({
  name: 'optimized',
  routeTree,
  createProviders: () => {
    resetAnalytics();
    useFavorites.setState({ ids: new Set() });
    const client = createQueryClient();
    return function Providers({ children }) {
      return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
    };
  },
});
