import type { ReactNode } from 'react';

type PageHeaderProps = { title: string; summary?: ReactNode; actions?: ReactNode };

export function PageHeader({ title, summary, actions }: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
        {summary ? <p className="mt-1 text-ink-muted">{summary}</p> : null}
      </div>
      {actions}
    </div>
  );
}
