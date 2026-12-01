import { useEffect, useState } from 'react';

type UzakVeri<Veri> =
  | { durum: 'yukleniyor'; veri: null }
  | { durum: 'hata'; veri: null }
  | { durum: 'hazir'; veri: Veri };

export function useUzakVeri<Veri>(yukle: () => Promise<Veri>) {
  const [hal, setState] = useState<UzakVeri<Veri>>({ durum: 'yukleniyor', veri: null });
  const [deneme, denemeyiAyarla] = useState(0);

  useEffect(() => {
    let etkin = true;
    setState({ durum: 'yukleniyor', veri: null });
    yukle().then(
      (veri) => etkin && setState({ durum: 'hazir', veri }),
      () => etkin && setState({ durum: 'hata', veri: null }),
    );
    return () => {
      etkin = false;
    };
  }, [yukle, deneme]);

  return { ...hal, yenidenDene: () => denemeyiAyarla(deneme + 1) };
}
