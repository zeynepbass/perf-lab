export function birikim(degerler: ArrayLike<number>) {
  let toplam = 0;
  for (let sira = 0; sira < degerler.length; sira += 1) toplam += degerler[sira] ?? 0;
  return toplam;
}

export function aritmetikOrtalama(degerler: ArrayLike<number>) {
  return degerler.length === 0 ? 0 : birikim(degerler) / degerler.length;
}

export function standartSapma(degerler: ArrayLike<number>) {
  if (degerler.length < 2) return 0;
  const ortalama = aritmetikOrtalama(degerler);
  let kareToplami = 0;
  for (let sira = 0; sira < degerler.length; sira += 1) {
    kareToplami += ((degerler[sira] ?? 0) - ortalama) ** 2;
  }
  return Math.sqrt(kareToplami / (degerler.length - 1));
}

export function ceyreklik(sirali: ArrayLike<number>, katsayi: number) {
  if (sirali.length === 0) return 0;
  const yer = (sirali.length - 1) * katsayi;
  const kucuk = Math.floor(yer);
  const baslangic = sirali[kucuk] ?? 0;
  const bitis = sirali[Math.min(kucuk + 1, sirali.length - 1)] ?? 0;
  return baslangic + (bitis - baslangic) * (yer - kucuk);
}

export function dagilimGrafigi(degerler: ArrayLike<number>, dilimSayisi: number, sinir: number) {
  const genislik = sinir / dilimSayisi;
  const dilimler = Array.from({ length: dilimSayisi }, (_, sira) => ({
    baslangic: Math.round(sira * genislik),
    bitis: Math.round((sira + 1) * genislik),
    adet: 0,
  }));
  for (let sira = 0; sira < degerler.length; sira += 1) {
    const dilim = dilimler[Math.min(dilimSayisi - 1, Math.floor((degerler[sira] ?? 0) / genislik))];
    if (dilim) dilim.adet += 1;
  }
  return dilimler;
}
