import { OrderHeader, OrderRow } from '@/entities/order/OrderRow';
import type { Order } from '@perf-lab/data';
import { useVirtualizer } from '@tanstack/react-virtual';
import { memo, useRef } from 'react';

const ESTIMATED_ROW_HEIGHT = 49;
const OVERSCAN_ROWS = 6;

type VirtualOrderTableProps = { orders: readonly Order[] };

export const VirtualOrderTable = memo(function VirtualOrderTable({
  orders,
}: VirtualOrderTableProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const rows = useVirtualizer({
    count: orders.length,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => ESTIMATED_ROW_HEIGHT,
    overscan: OVERSCAN_ROWS,
  });

  return (
    <div
      ref={scrollRef}
      role="region"
      aria-label="Sipariş listesi"
      tabIndex={0}
      className="h-[30rem] overflow-auto"
    >
      <div
        role="table"
        aria-label="Siparişler"
        aria-rowcount={orders.length + 1}
        className="min-w-[56rem]"
      >
        <OrderHeader />
        <div role="rowgroup" className="relative" style={{ height: rows.getTotalSize() }}>
          {rows.getVirtualItems().map(({ index, start }) => {
            const order = orders[index];
            if (!order) return null;
            return (
              <div
                key={order.id}
                ref={rows.measureElement}
                data-index={index}
                role="presentation"
                className="absolute inset-x-0 top-0"
                style={{ transform: `translateY(${start}px)` }}
              >
                <OrderRow order={order} rowIndex={index + 2} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
});
