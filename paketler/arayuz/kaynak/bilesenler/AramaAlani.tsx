import type { ComponentProps } from 'react';
import { Simge } from './Simge';

type AramaAlaniOzellikleri = Omit<ComponentProps<'input'>, 'type' | 'onChange'> & {
  etiket: string;
  onValueChange: (deger: string) => void;
};

export function AramaAlani({
  etiket,
  onValueChange,
  className = '',
  ...props
}: AramaAlaniOzellikleri) {
  return (
    <div className={`relative ${className}`}>
      <Simge
        ad="arama"
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-murekkep-silik"
      />
      <input
        type="search"
        aria-label={etiket}
        placeholder={etiket}
        onChange={(event) => onValueChange(event.target.value)}
        className="h-(--denetim-y) w-full rounded-sm border border-cizgi bg-yuzey pr-3 pl-9 text-murekkep transition-colors placeholder:text-murekkep-silik hover:border-cizgi-belirgin"
        {...props}
      />
    </div>
  );
}
