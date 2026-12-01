import { TercihAlanlari } from '@/ozellikler/tercihler/TercihAlanlari';
import { useUygulamaDurumu } from '@/ortak/yardimcilar/uygulamaDurumu';
import { SayfaBasligi } from '@perf-lab/arayuz';

export function AyarlarSayfasi() {
  const { ayarlar, ayarlariDegistir } = useUygulamaDurumu();
  return (
    <>
      <SayfaBasligi baslik="Ayarlar" ozet="Tercihler bu tarayıcıda saklanır" />
      <TercihAlanlari ayarlar={ayarlar} onChange={ayarlariDegistir} />
    </>
  );
}
