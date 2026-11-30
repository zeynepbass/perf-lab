import { act, render, screen } from '@testing-library/react';
import { MetricsBar } from './MetricsBar';
import { observeInteractions } from './observeInteractions';
import { RenderProbe } from './RenderProbe';
import { createMetricsStore, exposeMetrics, metricsStore } from './store';

type ObserverCallback = (list: { getEntries: () => unknown[] }) => void;

function stubObserver() {
  let notify: ObserverCallback = () => undefined;
  class FakeObserver {
    static supportedEntryTypes = ['event'];
    constructor(callback: ObserverCallback) {
      notify = callback;
    }
    observe = vi.fn();
    disconnect = vi.fn();
  }
  vi.stubGlobal('PerformanceObserver', FakeObserver);
  return (entries: unknown[]) => notify({ getEntries: () => entries });
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
  metricsStore.reset();
});

describe('metrics store', () => {
  it('counts renders per probe', () => {
    const store = createMetricsStore();
    store.recordRender('card', 2);
    store.recordRender('card', 3);
    store.recordRender('table', 1);
    expect(store.snapshot()).toMatchObject({
      renders: 3,
      renderDuration: 6,
      rendersById: { card: 2, table: 1 },
    });
  });

  it('keeps a bounded interaction history', () => {
    const store = createMetricsStore();
    Array.from({ length: 40 }, (_, index) => store.recordInteraction(index));
    expect(store.snapshot().interactions).toHaveLength(24);
    expect(store.snapshot().lastInteraction).toBe(39);
  });

  it('exposes snapshot and reset to measurement tools', () => {
    exposeMetrics();
    metricsStore.recordRender('card', 1);
    expect(window.__perfLab?.snapshot().renders).toBe(1);
    window.__perfLab?.reset();
    expect(window.__perfLab?.snapshot().renders).toBe(0);
  });
});

describe('RenderProbe', () => {
  it('records a render for its subtree', () => {
    render(
      <RenderProbe id="probe">
        <p>içerik</p>
      </RenderProbe>,
    );
    expect(metricsStore.snapshot().rendersById.probe).toBe(1);
  });
});

describe('observeInteractions', () => {
  it('reports the longest duration per interaction and skips plain events', () => {
    const emit = stubObserver();
    const durations: number[] = [];
    const disconnect = observeInteractions((duration) => durations.push(duration));
    emit([
      { interactionId: 1, duration: 24 },
      { interactionId: 1, duration: 56 },
      { interactionId: 0, duration: 400 },
    ]);
    expect(durations).toEqual([56]);
    disconnect();
  });

  it('does nothing without event timing support', () => {
    vi.stubGlobal('PerformanceObserver', undefined);
    expect(() => observeInteractions(() => undefined)()).not.toThrow();
  });
});

describe('MetricsBar', () => {
  it('shows live readings', () => {
    vi.useFakeTimers();
    const emit = stubObserver();
    render(<MetricsBar />);
    emit([{ interactionId: 3, duration: 312 }]);
    act(() => vi.advanceTimersByTime(800));
    expect(screen.getByRole('region', { name: 'Canlı metrikler' })).toHaveTextContent('312ms');
    expect(screen.getByRole('img', { name: 'Son etkileşim süreleri' })).toBeInTheDocument();
  });
});
