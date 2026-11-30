const MIN_CARD_WIDTH = 210;
const MIN_COLUMNS = 2;
const CARD_BODY_HEIGHT = 158;

export const GRID_GAP = 8;

export function columnsFor(width: number) {
  return Math.max(MIN_COLUMNS, Math.floor((width + GRID_GAP) / (MIN_CARD_WIDTH + GRID_GAP)));
}

export function estimateRowHeight(width: number, columns: number) {
  const cardWidth = (width - GRID_GAP * (columns - 1)) / columns;
  return Math.round(cardWidth * 0.75 + CARD_BODY_HEIGHT);
}
