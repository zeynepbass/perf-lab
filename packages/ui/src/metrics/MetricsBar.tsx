import { useEffect, useState } from 'react';
import { observeInteractions } from './observeInteractions';
import { metricsStore, type MetricsSnapshot } from './store';

const SAMPLE_INTERVAL = 400;
const GOOD_INTERACTION = 200;
const TRACE_SLOTS = 24;

const numberFormat = new Intl.NumberFormat('tr-TR');

function isSameReading(a: MetricsSnapshot, b: MetricsSnapshot) {
  return a.renders === b.renders && a.domNodes === b.domNodes && a.interactions === b.interactions;
}

function useMetricsReading() {
  const [reading, setReading] = useState(metricsStore.snapshot);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const next = metricsStore.snapshot();
      setReading((current) => (isSameReading(current, next) ? current : next));
    }, SAMPLE_INTERVAL);
    const disconnect = observeInteractions(metricsStore.recordInteraction);
    return () => {
      window.clearInterval(timer);
      disconnect();
    };
  }, []);

  return reading;
}

type ReadingProps = { label: string; value: string; unit?: string; width: string };

function Reading({ label, value, unit, width }: ReadingProps) {
  return (
    <div className="flex items-baseline gap-2 border-l border-line px-3 first:border-l-0 sm:px-4">
      <dt className="caption">{label}</dt>
      <dd className={`readout text-sm font-semibold text-variant-text ${width}`}>
        {value}
        {unit ? <span className="ml-1 text-xs font-normal text-ink-subtle">{unit}</span> : null}
      </dd>
    </div>
  );
}

function InteractionTrace({ interactions }: { interactions: readonly number[] }) {
  const peak = Math.max(GOOD_INTERACTION, ...interactions);
  return (
    <svg
      viewBox={`0 0 ${TRACE_SLOTS * 4} 20`}
      className="hidden h-5 w-24 md:block"
      role="img"
      aria-label="Son etkileşim süreleri"
    >
      <line x1="0" x2={TRACE_SLOTS * 4} y1="19.5" y2="19.5" stroke="var(--line-strong)" />
      {interactions.map((duration, index) => {
        const height = Math.max(2, (duration / peak) * 18);
        return (
          <rect
            key={index}
            x={(TRACE_SLOTS - interactions.length + index) * 4}
            y={19 - height}
            width="3"
            height={height}
            fill={duration > GOOD_INTERACTION ? 'var(--danger-text)' : 'var(--variant-mark)'}
          />
        );
      })}
    </svg>
  );
}

export function MetricsBar() {
  const { renders, domNodes, lastInteraction, interactions } = useMetricsReading();

  return (
    <section
      aria-label="Canlı metrikler"
      className="ruler sticky top-0 z-30 flex h-10 items-center justify-between border-b border-line bg-sunken"
    >
      <dl className="flex items-center">
        <Reading label="render" value={numberFormat.format(renders)} width="min-w-[5ch]" />
        <Reading label="dom" value={numberFormat.format(domNodes)} width="min-w-[5ch]" />
        <Reading
          label="etkileşim"
          value={lastInteraction === null ? '–' : numberFormat.format(Math.round(lastInteraction))}
          unit="ms"
          width="min-w-[6ch]"
        />
      </dl>
      <div className="pr-4">
        <InteractionTrace interactions={interactions} />
      </div>
    </section>
  );
}
