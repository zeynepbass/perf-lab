import type { Meta, StoryObj } from '@storybook/react-vite';
import { CubukListesi } from './CubukListesi';
import { Dagilim } from './Dagilim';
import { CizgiGrafik } from './CizgiGrafik';

const noktalar = Array.from({ length: 24 }, (_, sira) => ({
  etiket: `H${sira + 1}`,
  deger: Math.round(400 + Math.sin(sira / 3) * 180 + sira * 14),
}));

const cubuklar = [
  { kimlik: 'marmara', etiket: 'Marmara', deger: 1840 },
  { kimlik: 'ege', etiket: 'Ege', deger: 1210 },
  { kimlik: 'akdeniz', etiket: 'Akdeniz', deger: 920 },
];

const dilimler = Array.from({ length: 20 }, (_, sira) => ({
  baslangic: sira * 50,
  bitis: (sira + 1) * 50,
  adet: Math.round(200 * Math.exp(-((sira - 7) ** 2) / 18)),
}));

const meta = { title: 'Grafikler' } satisfies Meta;
export default meta;

type Hikaye = StoryObj<typeof meta>;

export const Çizgi: Hikaye = {
  render: () => <CizgiGrafik noktalar={noktalar} degerBicimle={String} aciklama="Haftalık ciro" />,
};
export const Çubuk: Hikaye = {
  render: () => <CubukListesi veri={cubuklar} degerBicimle={String} etiket="Bölgeler" />,
};
export const Dağılım: Hikaye = {
  render: () => <Dagilim dilimler={dilimler} ucBicimle={String} etiket="Tutar dağılımı" />,
};
