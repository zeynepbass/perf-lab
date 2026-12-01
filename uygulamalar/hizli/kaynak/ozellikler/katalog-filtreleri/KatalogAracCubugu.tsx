import type { KatalogFiltreleri, KatalogSiralamasi } from '@perf-lab/veri';
import { Dugme, Simge, AramaAlani, Secim, YanPanel, type SecimSecenegi } from '@perf-lab/arayuz';
import type { ReactNode } from 'react';

const siralamaSecenekleri: readonly SecimSecenegi<KatalogSiralamasi>[] = [
  { deger: 'populer', etiket: 'En popüler' },
  { deger: 'fiyat-artan', etiket: 'Fiyat: artan' },
  { deger: 'fiyat-azalan', etiket: 'Fiyat: azalan' },
  { deger: 'puan', etiket: 'Puan' },
  { deger: 'yeni', etiket: 'En yeni' },
];

type KatalogAracCubuguOzellikleri = {
  sorgu: string;
  siralama: KatalogSiralamasi;
  onChange: (yama: Partial<Pick<KatalogFiltreleri, 'sorgu' | 'siralama'>>) => void;
  filtreAlanlari: ReactNode;
};

export function KatalogAracCubugu({
  sorgu,
  siralama,
  onChange,
  filtreAlanlari,
}: KatalogAracCubuguOzellikleri) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      <AramaAlani
        etiket="Ürün ara"
        value={sorgu}
        onValueChange={(deger) => onChange({ sorgu: deger })}
        className="min-w-52 flex-1"
      />
      <Secim
        etiket="Sıralama"
        deger={siralama}
        secenekler={siralamaSecenekleri}
        onValueChange={(deger) => onChange({ siralama: deger })}
        className="flex-1 sm:w-48 sm:flex-none"
      />
      <div className="xl:hidden">
        <YanPanel
          baslik="Filtreler"
          tetikleyici={
            <Dugme>
              <Simge ad="filtre" className="size-4" />
              Filtreler
            </Dugme>
          }
        >
          {filtreAlanlari}
        </YanPanel>
      </div>
    </div>
  );
}
