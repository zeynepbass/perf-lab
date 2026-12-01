import type { Meta, StoryObj } from '@storybook/react-vite';
import { Marka } from '../yerlesim/Marka';
import { SurumAnahtari } from '../yerlesim/SurumAnahtari';
import { OlcumCubugu } from './OlcumCubugu';

const meta = { title: 'Ölçüm çubuğu', component: OlcumCubugu } satisfies Meta<typeof OlcumCubugu>;
export default meta;

type Hikaye = StoryObj<typeof meta>;

export const Canlı: Hikaye = {};
export const Başlık: Hikaye = {
  render: () => (
    <div className="flex items-center justify-between">
      <Marka />
      <SurumAnahtari guncel="hizli" kardesAdresi="#yavas" />
    </div>
  ),
};
