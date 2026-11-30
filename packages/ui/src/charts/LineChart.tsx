import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';

export type LinePoint = { label: string; value: number };

type LineChartProps = {
  points: readonly LinePoint[];
  formatValue: (value: number) => string;
  description: string;
};

const DEFAULT_WIDTH = 720;
const LABEL_WIDTH = 96;
const HEIGHT = 240;
const PADDING = { top: 16, right: 16, bottom: 28, left: 64 };
const PLOT_HEIGHT = HEIGHT - PADDING.top - PADDING.bottom;
const TICK_RATIOS = [0, 0.25, 0.5, 0.75, 1];

function niceCeiling(value: number) {
  if (value <= 0) return 1;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const step = [1, 2, 2.5, 4, 5, 8, 10].find((candidate) => candidate * magnitude >= value) ?? 10;
  return step * magnitude;
}

function useMeasuredWidth() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(DEFAULT_WIDTH);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(Math.max(280, Math.round(entry.contentRect.width)));
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return { frameRef, width };
}

export function LineChart({ points, formatValue, description }: LineChartProps) {
  const titleId = useId();
  const { frameRef, width } = useMeasuredWidth();
  const plotWidth = width - PADDING.left - PADDING.right;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const ceiling = niceCeiling(Math.max(0, ...points.map(({ value }) => value)));
  const lastIndex = Math.max(points.length - 1, 1);
  const xAt = (index: number) => PADDING.left + (index / lastIndex) * plotWidth;
  const yAt = (value: number) => PADDING.top + (1 - value / ceiling) * PLOT_HEIGHT;
  const path = points
    .map(({ value }, index) => `${index === 0 ? 'M' : 'L'}${xAt(index)} ${yAt(value)}`)
    .join('');
  const active = activeIndex === null ? undefined : points[activeIndex];
  const labelStride = Math.max(1, Math.ceil((points.length * LABEL_WIDTH) / plotWidth));

  const trackPointer = (event: PointerEvent<SVGSVGElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const ratio = ((event.clientX - bounds.left) / bounds.width) * width - PADDING.left;
    const index = Math.round((ratio / plotWidth) * lastIndex);
    setActiveIndex(Math.min(points.length - 1, Math.max(0, index)));
  };

  const trackKeyboard = (event: KeyboardEvent<HTMLDivElement>) => {
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!direction) return;
    event.preventDefault();
    setActiveIndex((current) =>
      Math.min(points.length - 1, Math.max(0, (current ?? 0) + direction)),
    );
  };

  return (
    <div
      ref={frameRef}
      className="relative"
      role="slider"
      tabIndex={0}
      aria-label={description}
      aria-valuemin={0}
      aria-valuemax={Math.max(points.length - 1, 0)}
      aria-valuenow={activeIndex ?? 0}
      aria-valuetext={
        active ? `${active.label}: ${formatValue(active.value)}` : 'Ok tuşlarıyla gez'
      }
      onKeyDown={trackKeyboard}
      onBlur={() => setActiveIndex(null)}
    >
      <svg
        viewBox={`0 0 ${width} ${HEIGHT}`}
        className="h-auto w-full"
        aria-labelledby={titleId}
        role="img"
        onPointerMove={trackPointer}
        onPointerLeave={() => setActiveIndex(null)}
      >
        <title id={titleId}>{description}</title>
        {TICK_RATIOS.map((ratio) => (
          <g key={ratio}>
            <line
              x1={PADDING.left}
              x2={width - PADDING.right}
              y1={yAt(ceiling * ratio)}
              y2={yAt(ceiling * ratio)}
              stroke="var(--line)"
            />
            <text
              x={PADDING.left - 8}
              y={yAt(ceiling * ratio) + 4}
              textAnchor="end"
              fontSize="12"
              fill="var(--ink-subtle)"
              className="readout"
            >
              {formatValue(ceiling * ratio)}
            </text>
          </g>
        ))}
        {points.map((point, index) =>
          index % labelStride === 0 ? (
            <text
              key={point.label}
              x={xAt(index)}
              y={HEIGHT - 8}
              textAnchor={index === 0 ? 'start' : 'middle'}
              fontSize="12"
              fill="var(--ink-subtle)"
              className="readout"
            >
              {point.label}
            </text>
          ) : null,
        )}
        <path
          d={path}
          fill="none"
          stroke="var(--variant-mark)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {active && activeIndex !== null ? (
          <g>
            <line
              x1={xAt(activeIndex)}
              x2={xAt(activeIndex)}
              y1={PADDING.top}
              y2={HEIGHT - PADDING.bottom}
              stroke="var(--line-strong)"
            />
            <circle
              cx={xAt(activeIndex)}
              cy={yAt(active.value)}
              r="5"
              fill="var(--variant-mark)"
              stroke="var(--surface)"
              strokeWidth="2"
            />
          </g>
        ) : null}
      </svg>
      {active ? (
        <div className="pointer-events-none absolute top-0 right-0 rounded-sm border border-line-strong bg-raised px-3 py-1.5">
          <p className="caption">{active.label}</p>
          <p className="readout text-sm font-semibold">{formatValue(active.value)}</p>
        </div>
      ) : null}
    </div>
  );
}
