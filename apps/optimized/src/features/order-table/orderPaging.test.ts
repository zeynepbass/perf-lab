import { locateOrder, pagesInRange } from './orderPaging';

describe('order paging', () => {
  it('lists every page touched by the visible range', () => {
    expect(pagesInRange(0, 20)).toEqual([0]);
    expect(pagesInRange(95, 210)).toEqual([0, 1, 2]);
    expect(pagesInRange(0, -1)).toEqual([0]);
  });

  it('locates an order inside its page', () => {
    expect(locateOrder(245)).toEqual({ page: 2, position: 45 });
  });
});
