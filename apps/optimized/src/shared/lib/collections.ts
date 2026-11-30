export function toggleItem<Item>(items: readonly Item[], item: Item): Item[] {
  return items.includes(item) ? items.filter((candidate) => candidate !== item) : [...items, item];
}
