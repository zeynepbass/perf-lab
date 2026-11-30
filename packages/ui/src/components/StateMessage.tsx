import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

type StateMessageProps = {
  title: string;
  description: string;
  icon?: IconName;
  code?: string;
  action?: ReactNode;
  tone?: 'neutral' | 'error';
};

export function StateMessage({
  title,
  description,
  icon = 'empty',
  code,
  action,
  tone = 'neutral',
}: StateMessageProps) {
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className="grid justify-items-start gap-3 rounded-md border border-dashed border-line-strong bg-surface p-6 sm:p-10"
    >
      <Icon
        name={tone === 'error' ? 'alert' : icon}
        className={`size-7 ${tone === 'error' ? 'text-danger-text' : 'text-ink-subtle'}`}
      />
      {code ? <p className="readout text-4xl font-semibold text-variant-text">{code}</p> : null}
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="max-w-prose text-ink-muted">{description}</p>
      {action}
    </div>
  );
}
