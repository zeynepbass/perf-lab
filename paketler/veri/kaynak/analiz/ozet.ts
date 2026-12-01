import type { Siparis } from '../model/semalar';
import type { SiparisDonemi } from '../sorgular/siparisler';

const GUN = 86_400_000;

export type SiparisOzeti = {
  ciro: number;
  siparisSayisi: number;
  ortalamaSiparis: number;
  iptalOrani: number;
  seri: { etiket: string; deger: number }[];
};

const kovaGunleri: Record<SiparisDonemi, number> = { '30': 1, '90': 3, '365': 5 };

export function siparisleriOzetle(
  siparisler: readonly Siparis[],
  donem: SiparisDonemi,
  basvuruTarihi: number,
): SiparisOzeti {
  const genislikPayi = kovaGunleri[donem] * GUN;
  const kovaSayisi = Math.ceil((Number(donem) * GUN) / genislikPayi);
  const basla = basvuruTarihi - kovaSayisi * genislikPayi;
  const kovalar = new Float64Array(kovaSayisi);
  const etiketBicimi = new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });
  let ciro = 0;
  let iptal = 0;

  for (const { durum: durum, toplam, verilisZamani } of siparisler) {
    if (durum === 'iptal') {
      iptal += 1;
      continue;
    }
    ciro += toplam;
    const sira = Math.min(
      kovaSayisi - 1,
      Math.max(0, Math.floor((verilisZamani - basla) / genislikPayi)),
    );
    kovalar[sira] = (kovalar[sira] ?? 0) + toplam;
  }

  const faturali = siparisler.length - iptal;
  return {
    ciro,
    siparisSayisi: siparisler.length,
    ortalamaSiparis: faturali === 0 ? 0 : ciro / faturali,
    iptalOrani: siparisler.length === 0 ? 0 : iptal / siparisler.length,
    seri: Array.from(kovalar, (deger, sira) => ({
      etiket: etiketBicimi.format(basla + (sira + 0.5) * genislikPayi),
      deger: Math.round(deger),
    })),
  };
}
