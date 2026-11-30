import { defineAppSuite } from '../../../../tests/integration/appSuite';
import { AppState } from './AppState';
import { routeTree } from './router';

defineAppSuite({ name: 'naive', routeTree, createProviders: () => AppState });
