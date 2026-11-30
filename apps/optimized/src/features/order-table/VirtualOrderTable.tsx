import { OrderHeader, OrderRow, OrderRowSkeleton } from '@/entities/order/OrderRow';
import type { OrderFilters } from '@perf-lab/data';
import { useVirtualizer } from '@tanstack/react-virtual';
import { memo, useRef } from 'react';
import { useOrderPages } from './useOrderPages';

const ESTIMATED_ROW_HEIGHT = 49;
const OVERSCAN_ROWS = 6;

type VirtualOrderTableProps = { filters: OrderFilters; total: number };

export const VirtualOrderTable = memo(function VirtualOrderTable({
  filters,
  total,
}: VirtualOrderTableProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const rows = useVirtualizer({
    count: total,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => ESTIMATED_ROW_HEIGHT,
    overscan: OVERSCAN_ROWS,
  });
  const visibleRows = rows.getVirtualItems();
  const orderAt = useOrderPages(
    filters,
    visibleRows.at(0)?.index ?? 0,
    visibleRows.at(-1)?.index ?? 0,
  );

  return (
    <div
      ref={scrollRef}
      role="region"
      aria-label="Sipariş listesi"
      tabIndex={0}
      className="h-[30rem] overflow-auto"
    >
      <div role="table" aria-label="Siparişler" aria-rowcount={total + 1} className="min-w-[56rem]">
        <OrderHeader />
        <div role="rowgroup" className="relative" style={{ height: rows.getTotalSize() }}>
          {visibleRows.map(({ index, start }) => {
            const order = orderAt(index);
            return (
              <div
                key={index}
                ref={rows.measureElement}
                data-index={index}
                role="presentation"
                className="absolute inset-x-0 top-0"
                style={{ transform: `translateY(${start}px)` }}
              >
                {order ? <OrderRow order={order} rowIndex={index + 2} /> : <OrderRowSkeleton />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
});
