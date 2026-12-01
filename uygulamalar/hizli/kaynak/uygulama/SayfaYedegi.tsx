import { Iskelet, IskeletIzgara } from '@perf-lab/arayuz';

export function SayfaYedegi() {
  return (
    <>
      <Iskelet className="mb-8 h-16 w-64" />
      <IskeletIzgara
        adet={8}
        etiket="Sayfa yükleniyor"
        className="grid grid-cols-2 gap-2 xl:grid-cols-4"
        ogeSinifi="h-56"
      />
    </>
  );
}
