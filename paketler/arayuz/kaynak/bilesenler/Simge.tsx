const yollar = {
  katalog: 'M3 3h6v6H3zM11 3h6v6h-6zM3 11h6v6H3zM11 11h6v6h-6z',
  pano: 'M3 17V9M8 17V4M13 17v-6M18 17V7',
  hesaplama: 'M6 6h8v8H6zM8 6V3M12 6V3M8 17v-3M12 17v-3M6 8H3M6 12H3M17 8h-3M17 12h-3',
  ayarlar: 'M3 6h8M15 6h2M3 14h2M9 14h8M13 4v4M7 12v4',
  arama: 'M9 4a5 5 0 1 0 0 10a5 5 0 0 0 0-10M13 13l4 4',
  kapat: 'M5 5l10 10M15 5L5 15',
  okUcu: 'M5 8l5 5l5-5',
  denetle: 'M4 10l4 4l8-9',
  filtre: 'M3 5h14M6 10h8M9 15h2',
  geri: 'M12 5l-5 5l5 5',
  alert: 'M10 3l8 14H2zM10 8v4M10 14v1',
  bos: 'M3 12l3-8h8l3 8v5H3zM3 12h4l1 2h4l1-2h4',
  yildiz: 'M10 3l2.1 4.6l4.9.5l-3.7 3.3l1.1 4.9L10 13.8l-4.4 2.5l1.1-4.9L3 8.1l4.9-.5z',
  oynat: 'M6 4l10 6l-10 6z',
} as const;

export type SimgeAdi = keyof typeof yollar;

export function Simge({ ad, className = 'size-5' }: { ad: SimgeAdi; className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
      focusable="false"
    >
      <path d={yollar[ad]} />
    </svg>
  );
}
