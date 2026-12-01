import { Dugme, DurumIletisi } from '@perf-lab/arayuz';

export function YuklemeHatasi({ yenidenDenenince }: { yenidenDenenince: () => void }) {
  return (
    <DurumIletisi
      ton="hata"
      baslik="Veri yüklenemedi"
      aciklama="Bağlantını kontrol edip yeniden dene."
      eylem={<Dugme onClick={yenidenDenenince}>Yeniden dene</Dugme>}
    />
  );
}
