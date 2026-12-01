export const kategoriKimlikleri = [
  'osiloskop',
  'multimetre',
  'spektrometre',
  'termal-kamera',
  'mikroskop',
  'santrifuj',
  'pipet',
  'lazer',
  'algilayici',
  'guc-kaynagi',
  'sinyal-ureteci',
  'terazi',
] as const;

export type KategoriKimligi = (typeof kategoriKimlikleri)[number];

export const kategoriEtiketleri: Record<KategoriKimligi, string> = {
  osiloskop: 'Osiloskop',
  multimetre: 'Multimetre',
  spektrometre: 'Spektrometre',
  'termal-kamera': 'Termal kamera',
  mikroskop: 'Mikroskop',
  santrifuj: 'Santrifüj',
  pipet: 'Pipet',
  lazer: 'Lazer',
  algilayici: 'Sensör',
  'guc-kaynagi': 'Güç kaynağı',
  'sinyal-ureteci': 'Sinyal üreteci',
  terazi: 'Hassas terazi',
};

export const markalar = [
  'Norda',
  'Ölçek',
  'Vektra',
  'Lumen8',
  'Kuvars',
  'Helio',
  'Tarama',
  'Axion',
] as const;

export const bolgeler = ['marmara', 'ege', 'akdeniz', 'ic-anadolu', 'karadeniz', 'dogu'] as const;
export type Bolge = (typeof bolgeler)[number];

export const bolgeEtiketleri: Record<Bolge, string> = {
  marmara: 'Marmara',
  ege: 'Ege',
  akdeniz: 'Akdeniz',
  'ic-anadolu': 'İç Anadolu',
  karadeniz: 'Karadeniz',
  dogu: 'Doğu',
};

export const channels = ['web', 'mobil', 'bayi', 'ihale'] as const;
export type Kanal = (typeof channels)[number];

export const kanalEtiketleri: Record<Kanal, string> = {
  web: 'Web',
  mobil: 'Mobil',
  bayi: 'Bayi',
  ihale: 'İhale',
};

export const siparisDurumlari = ['teslim', 'kargoda', 'hazirlaniyor', 'iptal'] as const;
export type SiparisDurumu = (typeof siparisDurumlari)[number];

export const siparisDurumuEtiketleri: Record<SiparisDurumu, string> = {
  teslim: 'Teslim edildi',
  kargoda: 'Kargoda',
  hazirlaniyor: 'Hazırlanıyor',
  iptal: 'İptal',
};
