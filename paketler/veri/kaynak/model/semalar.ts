import { z } from 'zod';
import { markalar, kategoriKimlikleri, channels, siparisDurumlari, bolgeler } from './sozluk';

export const urunKimligiSemasi = z.string().regex(/^u-\d{5}$/);

export const urunSemasi = z.object({
  kimlik: urunKimligiSemasi,
  ad: z.string().min(1),
  marka: z.enum(markalar),
  kategori: z.enum(kategoriKimlikleri),
  fiyat: z.number().positive(),
  puan: z.number().min(0).max(5),
  yorumSayisi: z.number().int().nonnegative(),
  stok: z.number().int().nonnegative(),
  cikisZamani: z.number().int(),
  populerlik: z.number().int().nonnegative(),
});

export const siparisSemasi = z.object({
  kimlik: z.string().regex(/^s-\d{6}$/),
  urunKimligi: urunKimligiSemasi,
  musteri: z.string().min(1),
  bolge: z.enum(bolgeler),
  kanal: z.enum(channels),
  durum: z.enum(siparisDurumlari),
  miktar: z.number().int().positive(),
  toplam: z.number().positive(),
  verilisZamani: z.number().int(),
});

export const urunListesiSemasi = z.array(urunSemasi);
export const siparisListesiSemasi = z.array(siparisSemasi);

export type Urun = z.infer<typeof urunSemasi>;
export type Siparis = z.infer<typeof siparisSemasi>;
