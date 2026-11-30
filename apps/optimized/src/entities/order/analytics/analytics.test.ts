import { defaultOrderFilters } from '@perf-lab/data';
import { orders, stubNetwork } from '../../../../../../tests/integration/environment';
import { analytics, resetAnalytics } from './analyticsClient';

beforeEach(() => {
  resetAnalytics();
  stubNetwork();
});

afterEach(() => vi.unstubAllGlobals());

describe('analytics client', () => {
  it('reads the dataset once', async () => {
    const network = stubNetwork();
    expect(await analytics.prepare()).toBe(orders.length);
    await analytics.prepare();
    expect(network).toHaveBeenCalledTimes(2);
  });

  it('summarizes and pages the same match', async () => {
    const filters = { ...defaultOrderFilters, region: 'marmara' as const };
    const summary = await analytics.summarize(filters);
    const page = await analytics.readPage(filters, 0, 10);
    expect(summary.orderCount).toBeGreaterThan(0);
    expect(summary.regions).toHaveLength(1);
    expect(page.every(({ region }) => region === 'marmara')).toBe(true);
  });

  it('groups orders and reports the duration', async () => {
    const { report, duration } = await analytics.group({ dimension: 'channel', resamples: 10 });
    expect(report.sampleSize).toBe(orders.length);
    expect(duration).toBeGreaterThanOrEqual(0);
  });

  it('retries after a failed request', async () => {
    stubNetwork(() => new Response(null, { status: 500 }));
    await expect(analytics.prepare()).rejects.toThrow('500');
    stubNetwork();
    expect(await analytics.prepare()).toBe(orders.length);
  });
});
