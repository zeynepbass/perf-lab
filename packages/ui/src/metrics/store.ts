import type { ProfilerOnRenderCallback } from 'react';

const INTERACTION_HISTORY = 24;

export type MetricsSnapshot = {
  renders: number;
  rendersById: Record<string, number>;
  renderDuration: number;
  domNodes: number;
  lastInteraction: number | null;
  interactions: readonly number[];
};

export type MetricsStore = ReturnType<typeof createMetricsStore>;

export function createMetricsStore() {
  let renders = 0;
  let renderDuration = 0;
  let rendersById = new Map<string, number>();
  let interactions: number[] = [];

  return {
    recordRender(id: string, duration: number) {
      renders += 1;
      renderDuration += duration;
      rendersById.set(id, (rendersById.get(id) ?? 0) + 1);
    },
    recordInteraction(duration: number) {
      interactions = [...interactions, duration].slice(-INTERACTION_HISTORY);
    },
    reset() {
      renders = 0;
      renderDuration = 0;
      rendersById = new Map();
      interactions = [];
    },
    snapshot(): MetricsSnapshot {
      return {
        renders,
        rendersById: Object.fromEntries(rendersById),
        renderDuration,
        domNodes: document.getElementsByTagName('*').length,
        lastInteraction: interactions.at(-1) ?? null,
        interactions,
      };
    },
  };
}

export const metricsStore = createMetricsStore();

export const recordProfilerRender: ProfilerOnRenderCallback = (id, _phase, actualDuration) => {
  metricsStore.recordRender(id, actualDuration);
};

declare global {
  interface Window {
    __perfLab?: Pick<MetricsStore, 'snapshot' | 'reset'>;
  }
}

export function exposeMetrics() {
  window.__perfLab = { snapshot: metricsStore.snapshot, reset: metricsStore.reset };
}
