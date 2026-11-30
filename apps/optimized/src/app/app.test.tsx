import { useFavorites } from '@/entities/product/favorites';
import { Fragment } from 'react';
import { defineAppSuite } from '../../../../tests/integration/appSuite';
import { routeTree } from './router';

defineAppSuite({
  name: 'optimized',
  routeTree,
  createProviders: () => {
    useFavorites.setState({ ids: new Set() });
    return Fragment;
  },
});
