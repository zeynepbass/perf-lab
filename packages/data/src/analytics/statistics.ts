export function sum(values: ArrayLike<number>) {
  let total = 0;
  for (let index = 0; index < values.length; index += 1) total += values[index] ?? 0;
  return total;
}

export function mean(values: ArrayLike<number>) {
  return values.length === 0 ? 0 : sum(values) / values.length;
}

export function standardDeviation(values: ArrayLike<number>) {
  if (values.length < 2) return 0;
  const average = mean(values);
  let squares = 0;
  for (let index = 0; index < values.length; index += 1) {
    squares += ((values[index] ?? 0) - average) ** 2;
  }
  return Math.sqrt(squares / (values.length - 1));
}

export function quantile(sorted: ArrayLike<number>, ratio: number) {
  if (sorted.length === 0) return 0;
  const position = (sorted.length - 1) * ratio;
  const lower = Math.floor(position);
  const from = sorted[lower] ?? 0;
  const to = sorted[Math.min(lower + 1, sorted.length - 1)] ?? 0;
  return from + (to - from) * (position - lower);
}

export function histogram(values: ArrayLike<number>, binCount: number, limit: number) {
  const width = limit / binCount;
  const bins = Array.from({ length: binCount }, (_, index) => ({
    from: Math.round(index * width),
    to: Math.round((index + 1) * width),
    count: 0,
  }));
  for (let index = 0; index < values.length; index += 1) {
    const bin = bins[Math.min(binCount - 1, Math.floor((values[index] ?? 0) / width))];
    if (bin) bin.count += 1;
  }
  return bins;
}
