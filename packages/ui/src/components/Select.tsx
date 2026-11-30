import { Select as RadixSelect } from 'radix-ui';
import { Icon } from './Icon';

export type SelectOption<Value extends string> = { value: Value; label: string };

type SelectProps<Value extends string> = {
  label: string;
  value: Value;
  options: readonly SelectOption<Value>[];
  onValueChange: (value: Value) => void;
  className?: string;
};

export function Select<Value extends string>({
  label,
  value,
  options,
  onValueChange,
  className = '',
}: SelectProps<Value>) {
  const handleChange = (next: string) => {
    const match = options.find((option) => option.value === next);
    if (match) onValueChange(match.value);
  };

  return (
    <RadixSelect.Root value={value} onValueChange={handleChange}>
      <RadixSelect.Trigger
        aria-label={label}
        className={`inline-flex h-(--control-h) items-center justify-between gap-3 rounded-sm border border-line bg-surface px-3 text-ink transition-colors hover:border-line-strong ${className}`}
      >
        <RadixSelect.Value />
        <RadixSelect.Icon>
          <Icon name="chevron" className="size-4 text-ink-subtle" />
        </RadixSelect.Icon>
      </RadixSelect.Trigger>
      <RadixSelect.Portal>
        <RadixSelect.Content
          position="popper"
          sideOffset={4}
          className="z-50 max-h-72 min-w-(--radix-select-trigger-width) overflow-hidden rounded-sm border border-line-strong bg-raised text-ink"
        >
          <RadixSelect.Viewport className="p-1">
            {options.map((option) => (
              <RadixSelect.Item
                key={option.value}
                value={option.value}
                className="flex cursor-pointer items-center justify-between gap-4 rounded-xs px-3 py-2 outline-none data-[highlighted]:bg-variant data-[highlighted]:text-variant-ink"
              >
                <RadixSelect.ItemText>{option.label}</RadixSelect.ItemText>
                <RadixSelect.ItemIndicator>
                  <Icon name="check" className="size-4" />
                </RadixSelect.ItemIndicator>
              </RadixSelect.Item>
            ))}
          </RadixSelect.Viewport>
        </RadixSelect.Content>
      </RadixSelect.Portal>
    </RadixSelect.Root>
  );
}
