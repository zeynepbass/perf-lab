import { useId, type ReactNode } from 'react';

type BolmeOzellikleri = {
  baslik: string;
  not?: string;
  eylemler?: ReactNode;
  children: ReactNode;
  className?: string;
  bosalt?: boolean;
};

export function Bolme({
  baslik,
  not,
  eylemler,
  children,
  className = '',
  bosalt,
}: BolmeOzellikleri) {
  const baslikKimligi = useId();
  return (
    <section
      aria-labelledby={baslikKimligi}
      className={`flex min-w-0 flex-col rounded-md border border-cizgi bg-yuzey ${className}`}
    >
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-cizgi px-(--kart-dolgu) py-2.5">
        <div className="flex flex-wrap items-baseline gap-x-3">
          <h2 id={baslikKimligi} className="text-base font-semibold">
            {baslik}
          </h2>
          {not ? <p className="altyazi">{not}</p> : null}
        </div>
        {eylemler}
      </header>
      <div className={bosalt ? 'min-w-0 flex-1' : 'min-w-0 flex-1 p-(--kart-dolgu)'}>
        {children}
      </div>
    </section>
  );
}
