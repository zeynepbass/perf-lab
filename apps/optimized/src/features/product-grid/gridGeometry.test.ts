import { columnsFor, estimateRowHeight } from './gridGeometry';

describe('grid geometry', () => {
  it.each([
    [0, 2],
    [328, 2],
    [768, 3],
    [920, 4],
    [1400, 6],
  ])('fits %i pixels into %i columns', (width, columns) => {
    expect(columnsFor(width)).toBe(columns);
  });

  it('estimates taller rows for wider cards', () => {
    expect(estimateRowHeight(1400, 4)).toBeGreaterThan(estimateRowHeight(920, 4));
  });
});
