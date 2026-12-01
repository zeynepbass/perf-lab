import {
  kanalEtiketleri,
  channels,
  siparisDurumlari,
  siparisDurumuEtiketleri,
  bolgeEtiketleri,
  bolgeler,
  type SiparisFiltreleri,
} from '@perf-lab/veri';
import { AramaAlani, BolumluDenetim, Secim } from '@perf-lab/arayuz';

type SiparisFiltreAlanlariOzellikleri = {
  filtreler: SiparisFiltreleri;
  onChange: (yama: Partial<SiparisFiltreleri>) => void;
};

export function SiparisFiltreAlanlari({ filtreler, onChange }: SiparisFiltreAlanlariOzellikleri) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <BolumluDenetim
        etiket="Dönem"
        deger={filtreler.donem}
        secenekler={[
          { deger: '30', etiket: '30 gün' },
          { deger: '90', etiket: '90 gün' },
          { deger: '365', etiket: '1 yıl' },
        ]}
        onValueChange={(donem) => onChange({ donem })}
      />
      <Secim
        etiket="Bölge"
        deger={filtreler.bolge}
        secenekler={[
          { deger: 'hepsi', etiket: 'Tüm bölgeler' },
          ...bolgeler.map((deger) => ({ deger, etiket: bolgeEtiketleri[deger] })),
        ]}
        onValueChange={(bolge) => onChange({ bolge })}
        className="flex-1 sm:w-44 sm:flex-none"
      />
      <Secim
        etiket="Kanal"
        deger={filtreler.kanal}
        secenekler={[
          { deger: 'hepsi', etiket: 'Tüm kanallar' },
          ...channels.map((deger) => ({ deger, etiket: kanalEtiketleri[deger] })),
        ]}
        onValueChange={(kanal) => onChange({ kanal })}
        className="flex-1 sm:w-44 sm:flex-none"
      />
      <Secim
        etiket="Durum"
        deger={filtreler.durum}
        secenekler={[
          { deger: 'hepsi', etiket: 'Tüm durumlar' },
          ...siparisDurumlari.map((deger) => ({ deger, etiket: siparisDurumuEtiketleri[deger] })),
        ]}
        onValueChange={(durum) => onChange({ durum: durum })}
        className="flex-1 sm:w-44 sm:flex-none"
      />
      <AramaAlani
        etiket="Sipariş ya da müşteri ara"
        value={filtreler.sorgu}
        onValueChange={(sorgu) => onChange({ sorgu })}
        className="min-w-52 flex-1"
      />
    </div>
  );
}
