export type SayfaAdi = 'katalog' | 'urun' | 'pano' | 'hesaplama' | 'ayarlar';

const onGetiriciler = new Map<SayfaAdi, () => void>();

export function onGetirmeKaydet(sayfa: SayfaAdi, onGetir: () => void) {
  onGetiriciler.set(sayfa, onGetir);
}

function azVeriTercihi() {
  return 'connection' in navigator && Object(navigator.connection).saveData === true;
}

export function sayfayiOnGetir(sayfa: SayfaAdi) {
  if (!azVeriTercihi()) onGetiriciler.get(sayfa)?.();
}

export function onGetirmeIsleyicileri(sayfa: SayfaAdi) {
  const onGetir = () => sayfayiOnGetir(sayfa);
  return { onPointerEnter: onGetir, onFocus: onGetir };
}
