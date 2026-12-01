import { z } from 'zod';
import type { Siparis } from '../model/semalar';
import { channels, siparisDurumlari, bolgeler } from '../model/sozluk';
import { metniSadelestir } from './sadelestir';

const GUN = 86_400_000;

export const siparisDonemleri = ['30', '90', '365'] as const;
export type SiparisDonemi = (typeof siparisDonemleri)[number];

export const siparisFiltreSemasi = z.object({
  sorgu: z.string().max(80).catch(''),
  donem: z.enum(siparisDonemleri).catch('365'),
  bolge: z.enum(['hepsi', ...bolgeler]).catch('hepsi'),
  kanal: z.enum(['hepsi', ...channels]).catch('hepsi'),
  durum: z.enum(['hepsi', ...siparisDurumlari]).catch('hepsi'),
});

export type SiparisFiltreleri = z.infer<typeof siparisFiltreSemasi>;

export const varsayilanSiparisFiltreleri: SiparisFiltreleri = siparisFiltreSemasi.parse({});

export function siparisFiltreleriniOku(parametreler: URLSearchParams): SiparisFiltreleri {
  return siparisFiltreSemasi.parse(Object.fromEntries(parametreler));
}

export function siparisFiltreleriniYaz(filtreler: SiparisFiltreleri): URLSearchParams {
  const varsayilanlar = Object.entries(varsayilanSiparisFiltreleri);
  return new URLSearchParams(
    Object.entries(filtreler).filter(
      ([anahtar, deger]) =>
        !varsayilanlar.some(([ad, baslangicDegeri]) => ad === anahtar && baslangicDegeri === deger),
    ),
  );
}

export function siparisleriFiltrele(
  siparisler: readonly Siparis[],
  filtreler: SiparisFiltreleri,
  basvuruTarihi: number,
): Siparis[] {
  const esik = basvuruTarihi - Number(filtreler.donem) * GUN;
  const sorgu = metniSadelestir(filtreler.sorgu.trim());
  return siparisler.filter(
    (siparis) =>
      siparis.verilisZamani >= esik &&
      (filtreler.bolge === 'hepsi' || siparis.bolge === filtreler.bolge) &&
      (filtreler.kanal === 'hepsi' || siparis.kanal === filtreler.kanal) &&
      (filtreler.durum === 'hepsi' || siparis.durum === filtreler.durum) &&
      (sorgu === '' || metniSadelestir(`${siparis.kimlik} ${siparis.musteri}`).includes(sorgu)),
  );
}
