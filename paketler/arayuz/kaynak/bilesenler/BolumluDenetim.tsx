import { ToggleGroup } from 'radix-ui';
import type { SecimSecenegi } from './Secim';

type BolumluDenetimOzellikleri<Deger extends string> = {
  etiket: string;
  deger: Deger;
  secenekler: readonly SecimSecenegi<Deger>[];
  onValueChange: (deger: Deger) => void;
};

export function BolumluDenetim<Deger extends string>({
  etiket,
  deger,
  secenekler,
  onValueChange,
}: BolumluDenetimOzellikleri<Deger>) {
  const degisimiIsle = (sonraki: string) => {
    const eslesme = secenekler.find((secenek) => secenek.deger === sonraki);
    if (eslesme) onValueChange(eslesme.deger);
  };

  return (
    <ToggleGroup.Root
      type="single"
      value={deger}
      onValueChange={degisimiIsle}
      aria-label={etiket}
      className="inline-flex rounded-sm border border-cizgi bg-cukur p-0.5"
    >
      {secenekler.map((secenek) => (
        <ToggleGroup.Item
          key={secenek.deger}
          value={secenek.deger}
          className="h-8 rounded-xs px-3 text-sm text-murekkep-soluk transition-colors hover:text-murekkep data-[state=on]:bg-yukselti data-[state=on]:text-murekkep data-[state=on]:ring-1 data-[state=on]:ring-cizgi-belirgin"
        >
          {secenek.etiket}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}
