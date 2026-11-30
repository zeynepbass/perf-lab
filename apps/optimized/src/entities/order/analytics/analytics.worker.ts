import { expose } from 'comlink';
import { createAnalyticsApi } from './analyticsApi';

expose(createAnalyticsApi());
