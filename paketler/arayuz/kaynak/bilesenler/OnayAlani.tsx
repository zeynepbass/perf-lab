import { Checkbox } from 'radix-ui';
import { useId } from 'react';
import { Simge } from './Simge';

type OnayAlaniOzellikleri = {
  etiket: string;
  ipucu?: string;
  isaretli: boolean;
  onCheckedChange: (isaretli: boolean) => void;
};

export function OnayAlani({ etiket, ipucu, isaretli, onCheckedChange }: OnayAlaniOzellikleri) {
  const kimlik = useId();
  return (
    <div className="flex min-h-7 items-center gap-2">
      <Checkbox.Root
        id={kimlik}
        checked={isaretli}
        onCheckedChange={(sonraki) => onCheckedChange(sonraki === true)}
        className="grid size-4.5 shrink-0 place-items-center rounded-xs border border-cizgi-belirgin bg-yuzey transition-colors hover:border-murekkep data-[state=checked]:border-surum data-[state=checked]:bg-surum"
      >
        <Checkbox.Indicator className="text-surum-murekkep">
          <Simge ad="denetle" className="size-3.5" />
        </Checkbox.Indicator>
      </Checkbox.Root>
      <label htmlFor={kimlik} className="flex flex-1 cursor-pointer justify-between gap-2 text-sm">
        <span>{etiket}</span>
        {ipucu ? (
          <span aria-hidden="true" className="gosterge text-xs text-murekkep-silik">
            {ipucu}
          </span>
        ) : null}
      </label>
    </div>
  );
}
