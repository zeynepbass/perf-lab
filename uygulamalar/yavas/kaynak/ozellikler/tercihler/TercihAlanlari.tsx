import { Bolme, BolumluDenetim, type Ayarlar } from '@perf-lab/arayuz';

type TercihAlanlariOzellikleri = {
  ayarlar: Ayarlar;
  onChange: (ayarlar: Ayarlar) => void;
};

export function TercihAlanlari({ ayarlar, onChange }: TercihAlanlariOzellikleri) {
  return (
    <div className="grid max-w-2xl gap-4">
      <Bolme baslik="Tema">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-murekkep-soluk">Seçim iki sürüm arasında paylaşılır.</p>
          <BolumluDenetim
            etiket="Tema"
            deger={ayarlar.tema}
            secenekler={[
              { deger: 'koyu', etiket: 'Koyu' },
              { deger: 'acik', etiket: 'Açık' },
            ]}
            onValueChange={(tema) => onChange({ ...ayarlar, tema })}
          />
        </div>
      </Bolme>
      <Bolme baslik="Yoğunluk">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-murekkep-soluk">Tablo satırı ve kart iç boşluklarını ayarlar.</p>
          <BolumluDenetim
            etiket="Yoğunluk"
            deger={ayarlar.yogunluk}
            secenekler={[
              { deger: 'rahat', etiket: 'Rahat' },
              { deger: 'sikisik', etiket: 'Sıkı' },
            ]}
            onValueChange={(yogunluk) => onChange({ ...ayarlar, yogunluk })}
          />
        </div>
      </Bolme>
    </div>
  );
}
