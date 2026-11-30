import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';
import { KpiCard } from './KpiCard';
import { Panel } from './Panel';
import { SkeletonGrid } from './Skeleton';
import { StateMessage } from './StateMessage';

function StateGallery() {
  return (
    <div className="grid gap-4">
      <StateMessage
        title="Eşleşen ürün yok"
        description="Filtreleri gevşetmeyi dene."
        action={<Button>Filtreleri temizle</Button>}
      />
      <StateMessage
        tone="error"
        title="Veri yüklenemedi"
        description="Bağlantını kontrol edip yeniden dene."
        action={<Button>Yeniden dene</Button>}
      />
    </div>
  );
}

function LoadingGallery() {
  return (
    <SkeletonGrid
      count={4}
      label="Yükleniyor"
      className="grid grid-cols-2 gap-4"
      itemClassName="h-24"
    />
  );
}

function PanelGallery() {
  return (
    <Panel title="Bölge kırılımı" note="50.000 sipariş" flush>
      <div className="grid grid-cols-2 gap-px bg-line">
        <KpiCard label="Ciro" value="₺12,4 Mn" detail="+%4,2" />
        <KpiCard label="Sipariş" value="50.000" />
      </div>
    </Panel>
  );
}

const meta = { title: 'Geri bildirim' } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const Durumlar: Story = { render: StateGallery };
export const Yükleniyor: Story = { render: LoadingGallery };
export const Panel_: Story = { name: 'Panel ve KPI', render: PanelGallery };
