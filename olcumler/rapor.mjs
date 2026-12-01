import { olcumler } from './olcumler.mjs';

const tamSayi = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 });
const ondalik = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const skor = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 3,
  maximumFractionDigits: 3,
});

const OLAY_SURESI_TABANI = 16;

const bicimleyiciler = {
  inp: (deger) =>
    deger < OLAY_SURESI_TABANI ? `< ${OLAY_SURESI_TABANI} ms` : `${tamSayi.format(deger)} ms`,
  ms: (deger) => `${tamSayi.format(deger)} ms`,
  kb: (deger) => `${ondalik.format(deger)} KB`,
  adet: (deger) => tamSayi.format(deger),
  skor: (deger) => skor.format(deger),
};

export function olcumBicimle(birim, deger) {
  return bicimleyiciler[birim](deger);
}

export function degisimiAnlat(oncesi, sonrasi) {
  if (oncesi === sonrasi) return 'değişmedi';
  if (oncesi === 0) return 'arttı';
  const degisim = (sonrasi - oncesi) / oncesi;
  const yuzde = Math.abs(degisim) * 100;
  const yuvarlanmis = yuzde > 99 && sonrasi !== 0 ? Math.floor(yuzde * 10) / 10 : Math.round(yuzde);
  if (yuvarlanmis === 0) return 'değişmedi';
  return `${degisim < 0 ? '−' : '+'}%${String(yuvarlanmis).replace('.', ',')}`;
}

function karsilastirilabilirDeger(birim, deger) {
  return birim === 'inp' ? Math.max(deger, OLAY_SURESI_TABANI) : deger;
}

export function sonuclariKarsilastir(oncesi, sonrasi, kimlikler) {
  return olcumler
    .filter(({ kimlik }) => !kimlikler || kimlikler.includes(kimlik))
    .map(({ kimlik, etiket, birim, grup }) => ({
      kimlik,
      etiket,
      grup,
      oncesi: olcumBicimle(birim, oncesi[kimlik]),
      sonrasi: olcumBicimle(birim, sonrasi[kimlik]),
      degisim: degisimiAnlat(
        karsilastirilabilirDeger(birim, oncesi[kimlik]),
        karsilastirilabilirDeger(birim, sonrasi[kimlik]),
      ),
    }));
}
