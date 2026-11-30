import { resetAnalytics } from '@/entities/order/analytics/analyticsClient';
import { useFavorites } from '@/entities/product/favorites';
import { Fragment } from 'react';
import { defineAppSuite } from '../../../../tests/integration/appSuite';
import { routeTree } from './router';

defineAppSuite({
  name: 'optimized',
  routeTree,
  createProviders: () => {
    resetAnalytics();
    useFavorites.setState({ ids: new Set() });
    return Fragment;
  },
});
