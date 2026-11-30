export type Random = {
  next: () => number;
  integer: (min: number, max: number) => number;
  pick: <Item>(items: readonly Item[]) => Item;
  weighted: <Item>(entries: readonly (readonly [Item, number])[]) => Item;
  normal: () => number;
};

export function createRandom(seed: number): Random {
  let state = seed >>> 0;

  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };

  const integer = (min: number, max: number) => min + Math.floor(next() * (max - min + 1));

  const pick = <Item>(items: readonly Item[]): Item => {
    const item = items[integer(0, items.length - 1)];
    if (item === undefined) throw new RangeError('Cannot pick from an empty list');
    return item;
  };

  const weighted = <Item>(entries: readonly (readonly [Item, number])[]): Item => {
    const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
    let threshold = next() * total;
    for (const [item, weight] of entries) {
      threshold -= weight;
      if (threshold < 0) return item;
    }
    return pick(entries)[0];
  };

  const normal = () => {
    const radius = Math.sqrt(-2 * Math.log(1 - next()));
    return radius * Math.cos(2 * Math.PI * next());
  };

  return { next, integer, pick, weighted, normal };
}
