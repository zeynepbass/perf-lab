import { Select as RadixSecim } from 'radix-ui';
import { Simge } from './Simge';

export type SecimSecenegi<Deger extends string> = { deger: Deger; etiket: string };

type SecimOzellikleri<Deger extends string> = {
  etiket: string;
  deger: Deger;
  secenekler: readonly SecimSecenegi<Deger>[];
  onValueChange: (deger: Deger) => void;
  className?: string;
};

export function Secim<Deger extends string>({
  etiket,
  deger,
  secenekler,
  onValueChange,
  className = '',
}: SecimOzellikleri<Deger>) {
  const degisimiIsle = (sonraki: string) => {
    const eslesme = secenekler.find((secenek) => secenek.deger === sonraki);
    if (eslesme) onValueChange(eslesme.deger);
  };

  return (
    <RadixSecim.Root value={deger} onValueChange={degisimiIsle}>
      <RadixSecim.Trigger
        aria-label={etiket}
        className={`inline-flex h-(--denetim-y) items-center justify-between gap-3 rounded-sm border border-cizgi bg-yuzey px-3 text-murekkep transition-colors hover:border-cizgi-belirgin ${className}`}
      >
        <RadixSecim.Value />
        <RadixSecim.Icon>
          <Simge ad="okUcu" className="size-4 text-murekkep-silik" />
        </RadixSecim.Icon>
      </RadixSecim.Trigger>
      <RadixSecim.Portal>
        <RadixSecim.Content
          position="popper"
          sideOffset={4}
          className="z-50 max-h-72 min-w-(--radix-select-trigger-width) overflow-hidden rounded-sm border border-cizgi-belirgin bg-yukselti text-murekkep"
        >
          <RadixSecim.Viewport className="p-1">
            {secenekler.map((secenek) => (
              <RadixSecim.Item
                key={secenek.deger}
                value={secenek.deger}
                className="flex cursor-pointer items-center justify-between gap-4 rounded-xs px-3 py-2 outline-none data-[highlighted]:bg-surum data-[highlighted]:text-surum-murekkep"
              >
                <RadixSecim.ItemText>{secenek.etiket}</RadixSecim.ItemText>
                <RadixSecim.ItemIndicator>
                  <Simge ad="denetle" className="size-4" />
                </RadixSecim.ItemIndicator>
              </RadixSecim.Item>
            ))}
          </RadixSecim.Viewport>
        </RadixSecim.Content>
      </RadixSecim.Portal>
    </RadixSecim.Root>
  );
}
