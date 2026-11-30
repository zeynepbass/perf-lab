import { Profiler, type ReactNode } from 'react';
import { recordProfilerRender } from './store';

export function RenderProbe({ id, children }: { id: string; children: ReactNode }) {
  return (
    <Profiler id={id} onRender={recordProfilerRender}>
      {children}
    </Profiler>
  );
}
