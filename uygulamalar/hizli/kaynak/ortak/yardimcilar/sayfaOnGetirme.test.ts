import { onGetirmeIsleyicileri, sayfayiOnGetir, onGetirmeKaydet } from './sayfaOnGetirme';

function baglantiTaklidi(veriTasarrufu: boolean) {
  Object.defineProperty(navigator, 'connection', {
    configurable: true,
    value: { saveData: veriTasarrufu },
  });
}

describe('sayfa ön yüklemesi', () => {
  it('kayıtlı ön yüklemeyi niyet anında çalıştırır', () => {
    baglantiTaklidi(false);
    const onGetir = vi.fn();
    onGetirmeKaydet('pano', onGetir);
    onGetirmeIsleyicileri('pano').onPointerEnter();
    onGetirmeIsleyicileri('pano').onFocus();
    expect(onGetir).toHaveBeenCalledTimes(2);
  });

  it('veri tasarrufu tercihine ve bilinmeyen sayfalara uyar', () => {
    baglantiTaklidi(true);
    const onGetir = vi.fn();
    onGetirmeKaydet('hesaplama', onGetir);
    sayfayiOnGetir('hesaplama');
    baglantiTaklidi(false);
    sayfayiOnGetir('ayarlar');
    expect(onGetir).not.toHaveBeenCalled();
  });
});
