import { kanalEtiketleri, bolgeEtiketleri, type Siparis } from '@perf-lab/veri';

const etiketler: Record<'bolge' | 'kanal', Record<string, string>> = {
  bolge: bolgeEtiketleri,
  kanal: kanalEtiketleri,
};

export function toplamlarinaGore(siparisler: readonly Siparis[], anahtar: 'bolge' | 'kanal') {
  const toplamlar = new Map<string, number>();
  for (const siparis of siparisler) {
    if (siparis.durum === 'iptal') continue;
    toplamlar.set(siparis[anahtar], (toplamlar.get(siparis[anahtar]) ?? 0) + siparis.toplam);
  }
  return [...toplamlar]
    .map(([kimlik, deger]) => ({ kimlik, etiket: etiketler[anahtar][kimlik] ?? kimlik, deger }))
    .sort((a, b) => b.deger - a.deger);
}
