export const rotalar = {
  katalog: '/',
  urun: (kimlik: string) => `/urunler/${kimlik}`,
  pano: '/pano',
  hesaplama: '/hesaplama',
  ayarlar: '/ayarlar',
} as const;

export const rotaKaliplari = {
  katalog: '/',
  urun: '/urunler/:urunKimligi',
  pano: '/pano',
  hesaplama: '/hesaplama',
  ayarlar: '/ayarlar',
} as const;
