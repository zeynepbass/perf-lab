type IskeletOzellikleri = { className?: string };

export function Iskelet({ className = 'h-4 w-full' }: IskeletOzellikleri) {
  return <div aria-hidden="true" className={`iskelet rounded-xs ${className}`} />;
}

type IskeletIzgaraOzellikleri = {
  adet: number;
  ogeSinifi: string;
  className: string;
  etiket: string;
};

export function IskeletIzgara({ adet, ogeSinifi, className, etiket }: IskeletIzgaraOzellikleri) {
  return (
    <div role="status" aria-label={etiket} className={className}>
      {Array.from({ length: adet }, (_, sira) => (
        <Iskelet key={sira} className={ogeSinifi} />
      ))}
    </div>
  );
}
