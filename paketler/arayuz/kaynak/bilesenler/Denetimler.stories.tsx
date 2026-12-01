import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Rozet } from './Rozet';
import { Dugme } from './Dugme';
import { OnayAlani } from './OnayAlani';
import { AralikKaydirici } from './AralikKaydirici';
import { AramaAlani } from './AramaAlani';
import { BolumluDenetim } from './BolumluDenetim';
import { Secim } from './Secim';

const siralamaSecenekleri = [
  { deger: 'populer', etiket: 'En popüler' },
  { deger: 'fiyat', etiket: 'Fiyat' },
] as const;

function DugmeGalerisi() {
  return (
    <div className="flex flex-wrap gap-2">
      <Dugme niyet="birincil">Çalıştır</Dugme>
      <Dugme>Dışa aktar</Dugme>
      <Dugme niyet="sade">Vazgeç</Dugme>
      <Dugme disabled>Kapalı</Dugme>
      <Rozet ton="surum">ölçüldü</Rozet>
      <Rozet ton="tehlike">bütçe aşıldı</Rozet>
    </div>
  );
}

function AlanGalerisi() {
  const [sorgu, sorguyuAyarla] = useState('');
  const [siralama, siralamayiAyarla] = useState<'populer' | 'fiyat'>('populer');
  const [stokta, stoktayiAyarla] = useState(true);
  const [aralikDegeri, araligiAyarla] = useState<[number, number]>([100, 800]);
  return (
    <div className="grid max-w-sm gap-4">
      <AramaAlani etiket="Ürün ara" value={sorgu} onValueChange={sorguyuAyarla} />
      <Secim
        etiket="Sıralama"
        deger={siralama}
        secenekler={siralamaSecenekleri}
        onValueChange={siralamayiAyarla}
      />
      <BolumluDenetim
        etiket="Sıralama"
        deger={siralama}
        secenekler={siralamaSecenekleri}
        onValueChange={siralamayiAyarla}
      />
      <OnayAlani etiket="Stokta" ipucu="4.812" isaretli={stokta} onCheckedChange={stoktayiAyarla} />
      <AralikKaydirici
        etiket="Fiyat"
        enAz={0}
        enCok={1000}
        adim={10}
        deger={aralikDegeri}
        onValueChange={araligiAyarla}
        degerBicimle={(deger) => `${deger} ₺`}
      />
    </div>
  );
}

const meta = { title: 'Kontroller' } satisfies Meta;
export default meta;

type Hikaye = StoryObj<typeof meta>;

export const Butonlar: Hikaye = { render: DugmeGalerisi };
export const Alanlar: Hikaye = { render: AlanGalerisi };
