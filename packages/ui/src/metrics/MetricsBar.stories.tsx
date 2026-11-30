import type { Meta, StoryObj } from '@storybook/react-vite';
import { Brand } from '../layout/Brand';
import { VariantToggle } from '../layout/VariantToggle';
import { MetricsBar } from './MetricsBar';

const meta = { title: 'Ölçüm çubuğu', component: MetricsBar } satisfies Meta<typeof MetricsBar>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Canlı: Story = {};
export const Başlık: Story = {
  render: () => (
    <div className="flex items-center justify-between">
      <Brand />
      <VariantToggle current="optimized" siblingHref="#naive" />
    </div>
  ),
};
