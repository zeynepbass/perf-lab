import { TercihAlanlari } from '@/ozellikler/tercihler/TercihAlanlari';
import { useAyarlar } from '@/ozellikler/tercihler/ayarDeposu';
import { SayfaBasligi } from '@perf-lab/arayuz';

export default function AyarlarSayfasi() {
  const ayarlar = useAyarlar((hal) => hal.ayarlar);
  const degisim = useAyarlar((hal) => hal.degisim);
  return (
    <>
      <SayfaBasligi baslik="Ayarlar" ozet="Tercihler bu tarayıcıda saklanır" />
      <TercihAlanlari ayarlar={ayarlar} onChange={degisim} />
    </>
  );
}
