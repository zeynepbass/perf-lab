const paraBicimi = new Intl.NumberFormat('tr-TR', {
  style: 'currency',
  currency: 'TRY',
  maximumFractionDigits: 0,
});
const kisaParaBicimi = new Intl.NumberFormat('tr-TR', {
  style: 'currency',
  currency: 'TRY',
  notation: 'compact',
  maximumFractionDigits: 1,
});
const tamSayiBicimi = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 });
const yuzdeBicimi = new Intl.NumberFormat('tr-TR', {
  style: 'percent',
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const tarihBicimi = new Intl.DateTimeFormat('tr-TR', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export const paraBicimle = (deger: number) => paraBicimi.format(deger);
export const kisaParaBicimle = (deger: number) => kisaParaBicimi.format(deger);
export const tamSayiBicimle = (deger: number) => tamSayiBicimi.format(deger);
export const yuzdeBicimle = (deger: number) => yuzdeBicimi.format(deger);
export const tarihBicimle = (zamanDamgasi: number) => tarihBicimi.format(zamanDamgasi);
