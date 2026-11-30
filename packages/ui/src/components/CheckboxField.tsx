import { Checkbox } from 'radix-ui';
import { useId } from 'react';
import { Icon } from './Icon';

type CheckboxFieldProps = {
  label: string;
  hint?: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
};

export function CheckboxField({ label, hint, checked, onCheckedChange }: CheckboxFieldProps) {
  const id = useId();
  return (
    <div className="flex min-h-7 items-center gap-2">
      <Checkbox.Root
        id={id}
        checked={checked}
        onCheckedChange={(next) => onCheckedChange(next === true)}
        className="grid size-4.5 shrink-0 place-items-center rounded-xs border border-line-strong bg-surface transition-colors hover:border-ink data-[state=checked]:border-variant data-[state=checked]:bg-variant"
      >
        <Checkbox.Indicator className="text-variant-ink">
          <Icon name="check" className="size-3.5" />
        </Checkbox.Indicator>
      </Checkbox.Root>
      <label htmlFor={id} className="flex flex-1 cursor-pointer justify-between gap-2 text-sm">
        <span>{label}</span>
        {hint ? (
          <span aria-hidden="true" className="readout text-xs text-ink-subtle">
            {hint}
          </span>
        ) : null}
      </label>
    </div>
  );
}
