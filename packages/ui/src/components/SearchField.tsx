import type { ComponentProps } from 'react';
import { Icon } from './Icon';

type SearchFieldProps = Omit<ComponentProps<'input'>, 'type' | 'onChange'> & {
  label: string;
  onValueChange: (value: string) => void;
};

export function SearchField({ label, onValueChange, className = '', ...props }: SearchFieldProps) {
  return (
    <div className={`relative ${className}`}>
      <Icon
        name="search"
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-subtle"
      />
      <input
        type="search"
        aria-label={label}
        placeholder={label}
        onChange={(event) => onValueChange(event.target.value)}
        className="h-(--control-h) w-full rounded-sm border border-line bg-surface pr-3 pl-9 text-ink transition-colors placeholder:text-ink-subtle hover:border-line-strong"
        {...props}
      />
    </div>
  );
}
