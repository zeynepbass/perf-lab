import { useId, type ReactNode } from 'react';

type PanelProps = {
  title: string;
  note?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  flush?: boolean;
};

export function Panel({ title, note, actions, children, className = '', flush }: PanelProps) {
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className={`flex min-w-0 flex-col rounded-md border border-line bg-surface ${className}`}
    >
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line px-(--card-pad) py-2.5">
        <div className="flex flex-wrap items-baseline gap-x-3">
          <h2 id={headingId} className="text-base font-semibold">
            {title}
          </h2>
          {note ? <p className="caption">{note}</p> : null}
        </div>
        {actions}
      </header>
      <div className={flush ? 'min-w-0 flex-1' : 'min-w-0 flex-1 p-(--card-pad)'}>{children}</div>
    </section>
  );
}
