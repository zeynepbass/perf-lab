import { wrap } from 'comlink';
import type { AnalyticsApi } from './analyticsApi';

async function connect(): Promise<AnalyticsApi> {
  if (typeof Worker === 'undefined') {
    const { createAnalyticsApi } = await import('./analyticsApi');
    return createAnalyticsApi();
  }
  const worker = new Worker(new URL('./analytics.worker.ts', import.meta.url), { type: 'module' });
  const remote = wrap<AnalyticsApi>(worker);
  return {
    prepare: () => remote.prepare(),
    summarize: (filters) => remote.summarize(filters),
    readPage: (filters, offset, limit) => remote.readPage(filters, offset, limit),
    group: (request) => remote.group(request),
  };
}

let connection: Promise<AnalyticsApi> | null = null;

function connected() {
  connection ??= connect();
  return connection;
}

export const analytics: AnalyticsApi = {
  prepare: async () => (await connected()).prepare(),
  summarize: async (filters) => (await connected()).summarize(filters),
  readPage: async (filters, offset, limit) => (await connected()).readPage(filters, offset, limit),
  group: async (request) => (await connected()).group(request),
};

export function resetAnalytics() {
  connection = null;
}
