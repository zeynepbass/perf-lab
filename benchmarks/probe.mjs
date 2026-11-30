import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const webVitals = readFileSync(
  fileURLToPath(new URL('./node_modules/web-vitals/dist/web-vitals.iife.js', import.meta.url)),
  'utf8',
);

function installProbe() {
  const BLOCKING_THRESHOLD = 50;
  const state = { vitals: {}, longTasks: [] };
  const record = (metric) => {
    state.vitals[metric.name] = metric.value;
  };
  const options = { reportAllChanges: true, durationThreshold: 0 };
  const { onCLS, onFCP, onINP, onLCP, onTTFB } = globalThis.webVitals;
  [onCLS, onFCP, onINP, onLCP, onTTFB].forEach((subscribe) => subscribe(record, options));

  new PerformanceObserver((list) => {
    state.longTasks.push(...list.getEntries().map(({ duration }) => duration));
  }).observe({ type: 'longtask', buffered: true });

  globalThis.__probe = {
    read: () => ({
      ...state.vitals,
      longTasks: state.longTasks.length,
      blockingTime: state.longTasks.reduce(
        (total, duration) => total + Math.max(0, duration - BLOCKING_THRESHOLD),
        0,
      ),
      app: globalThis.__perfLab?.snapshot(),
    }),
    reset: () => {
      state.longTasks = [];
      delete state.vitals.INP;
      globalThis.__perfLab?.reset();
    },
    timeUntil: (selector) =>
      new Promise((resolve) => {
        addEventListener(
          'pointerdown',
          () => {
            const startedAt = performance.now();
            const poll = () => {
              if (document.querySelector(selector)) resolve(performance.now() - startedAt);
              else requestAnimationFrame(poll);
            };
            requestAnimationFrame(poll);
          },
          { once: true, capture: true },
        );
      }),
  };
}

export const probeScript = `${webVitals};globalThis.webVitals = webVitals;(${installProbe.toString()})();`;
