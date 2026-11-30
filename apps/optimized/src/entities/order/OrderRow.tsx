import {
  channelLabels,
  formatCurrency,
  formatDate,
  orderStatusLabels,
  regionLabels,
  type Order,
  type OrderStatus,
} from '@perf-lab/data';
import { Badge, RenderProbe, Skeleton } from '@perf-lab/ui';
import { memo } from 'react';

export const orderGridStyles =
  'grid min-w-[56rem] grid-cols-[7rem_minmax(10rem,1fr)_8rem_6rem_9rem_8rem_8rem] items-center gap-x-4 px-(--cell-x)';

const statusTones: Record<OrderStatus, 'ok' | 'neutral' | 'variant' | 'danger'> = {
  delivered: 'ok',
  shipped: 'neutral',
  processing: 'variant',
  cancelled: 'danger',
};

export function OrderHeader() {
  return (
    <div
      role="row"
      className={`${orderGridStyles} caption sticky top-0 z-10 border-b border-line bg-raised py-2`}
    >
      <span role="columnheader">sipariş</span>
      <span role="columnheader">müşteri</span>
      <span role="columnheader">bölge</span>
      <span role="columnheader">kanal</span>
      <span role="columnheader">durum</span>
      <span role="columnheader" className="text-right">
        tutar
      </span>
      <span role="columnheader" className="text-right">
        tarih
      </span>
    </div>
  );
}

export function OrderRowSkeleton() {
  return (
    <div aria-hidden="true" className={`${orderGridStyles} h-[3.0625rem] border-b border-line`}>
      <Skeleton className="col-span-full h-3" />
    </div>
  );
}

type OrderRowProps = { order: Order; rowIndex: number };

export const OrderRow = memo(function OrderRow({ order, rowIndex }: OrderRowProps) {
  return (
    <RenderProbe id="order-row">
      <div
        role="row"
        aria-rowindex={rowIndex}
        className={`${orderGridStyles} border-b border-line py-(--cell-y) text-sm hover:bg-raised`}
      >
        <span role="cell" className="readout text-ink-muted">
          {order.id}
        </span>
        <span role="cell" className="truncate">
          {order.customer}
        </span>
        <span role="cell">{regionLabels[order.region]}</span>
        <span role="cell">{channelLabels[order.channel]}</span>
        <span role="cell">
          <Badge tone={statusTones[order.status]}>{orderStatusLabels[order.status]}</Badge>
        </span>
        <span role="cell" className="readout text-right">
          {formatCurrency(order.total)}
        </span>
        <span role="cell" className="readout text-right text-ink-muted">
          {formatDate(order.placedAt)}
        </span>
      </div>
    </RenderProbe>
  );
});
