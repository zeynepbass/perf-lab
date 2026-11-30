import type { Meta, StoryObj } from '@storybook/react-vite';
import { BarList } from './BarList';
import { Histogram } from './Histogram';
import { LineChart } from './LineChart';

const points = Array.from({ length: 24 }, (_, index) => ({
  label: `H${index + 1}`,
  value: Math.round(400 + Math.sin(index / 3) * 180 + index * 14),
}));

const bars = [
  { id: 'marmara', label: 'Marmara', value: 1840 },
  { id: 'ege', label: 'Ege', value: 1210 },
  { id: 'akdeniz', label: 'Akdeniz', value: 920 },
];

const bins = Array.from({ length: 20 }, (_, index) => ({
  from: index * 50,
  to: (index + 1) * 50,
  count: Math.round(200 * Math.exp(-((index - 7) ** 2) / 18)),
}));

const meta = { title: 'Grafikler' } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const Çizgi: Story = {
  render: () => <LineChart points={points} formatValue={String} description="Haftalık ciro" />,
};
export const Çubuk: Story = {
  render: () => <BarList data={bars} formatValue={String} label="Bölgeler" />,
};
export const Dağılım: Story = {
  render: () => <Histogram bins={bins} formatEdge={String} label="Tutar dağılımı" />,
};
