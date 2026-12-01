const EN_AZ_KART_GENISLIGI = 210;
const EN_AZ_SUTUN = 2;
const KART_GOVDE_YUKSEKLIGI = 158;

export const IZGARA_BOSLUGU = 8;

export function sutunSayisi(genislik: number) {
  return Math.max(
    EN_AZ_SUTUN,
    Math.floor((genislik + IZGARA_BOSLUGU) / (EN_AZ_KART_GENISLIGI + IZGARA_BOSLUGU)),
  );
}

export function satirYuksekligiTahmini(genislik: number, sutunlar: number) {
  const kartGenisligi = (genislik - IZGARA_BOSLUGU * (sutunlar - 1)) / sutunlar;
  return Math.round(kartGenisligi * 0.75 + KART_GOVDE_YUKSEKLIGI);
}
