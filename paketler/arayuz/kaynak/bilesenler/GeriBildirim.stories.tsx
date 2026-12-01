import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dugme } from './Dugme';
import { GostergeKarti } from './GostergeKarti';
import { Bolme } from './Bolme';
import { IskeletIzgara } from './Iskelet';
import { DurumIletisi } from './DurumIletisi';

function DurumGalerisi() {
  return (
    <div className="grid gap-4">
      <DurumIletisi
        baslik="Eşleşen ürün yok"
        aciklama="Filtreleri gevşetmeyi dene."
        eylem={<Dugme>Filtreleri temizle</Dugme>}
      />
      <DurumIletisi
        ton="hata"
        baslik="Veri yüklenemedi"
        aciklama="Bağlantını kontrol edip yeniden dene."
        eylem={<Dugme>Yeniden dene</Dugme>}
      />
    </div>
  );
}

function YuklemeGalerisi() {
  return (
    <IskeletIzgara
      adet={4}
      etiket="Yükleniyor"
      className="grid grid-cols-2 gap-4"
      ogeSinifi="h-24"
    />
  );
}

function BolmeGalerisi() {
  return (
    <Bolme baslik="Bölge kırılımı" not="50.000 sipariş" bosalt>
      <div className="grid grid-cols-2 gap-px bg-cizgi">
        <GostergeKarti etiket="Ciro" deger="₺12,4 Mn" ayrinti="+%4,2" />
        <GostergeKarti etiket="Sipariş" deger="50.000" />
      </div>
    </Bolme>
  );
}

const meta = { title: 'Geri bildirim' } satisfies Meta;
export default meta;

type Hikaye = StoryObj<typeof meta>;

export const Durumlar: Hikaye = { render: DurumGalerisi };
export const Yükleniyor: Hikaye = { render: YuklemeGalerisi };
export const Panel_: Hikaye = { name: 'Panel ve KPI', render: BolmeGalerisi };
