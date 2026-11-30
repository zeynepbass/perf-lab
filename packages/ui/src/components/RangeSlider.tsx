import { Slider } from 'radix-ui';

type RangeSliderProps = {
  label: string;
  min: number;
  max: number;
  step: number;
  value: readonly [number, number];
  onValueChange: (value: [number, number]) => void;
  formatValue: (value: number) => string;
};

const thumbStyles =
  'block h-5 w-2.5 rounded-xs border border-line-strong bg-ink transition-colors hover:bg-variant';

export function RangeSlider({
  label,
  min,
  max,
  step,
  value,
  onValueChange,
  formatValue,
}: RangeSliderProps) {
  const [low, high] = value;
  return (
    <div className="grid gap-2">
      <Slider.Root
        min={min}
        max={max}
        step={step}
        value={[low, high]}
        onValueChange={([nextLow = min, nextHigh = max]) => onValueChange([nextLow, nextHigh])}
        className="relative flex h-6 w-full touch-none items-center"
      >
        <Slider.Track className="relative h-1 grow bg-line">
          <Slider.Range className="absolute h-full bg-variant-text" />
        </Slider.Track>
        <Slider.Thumb className={thumbStyles} aria-label={`${label}: alt sınır`} />
        <Slider.Thumb className={thumbStyles} aria-label={`${label}: üst sınır`} />
      </Slider.Root>
      <div className="readout flex justify-between text-xs text-ink-muted">
        <span>{formatValue(low)}</span>
        <span>{formatValue(high)}</span>
      </div>
    </div>
  );
}
