export const categoryIds = [
  'oscilloscope',
  'multimeter',
  'spectrometer',
  'thermal-camera',
  'microscope',
  'centrifuge',
  'pipette',
  'laser',
  'sensor',
  'power-supply',
  'signal-generator',
  'balance',
] as const;

export type CategoryId = (typeof categoryIds)[number];

export const categoryLabels: Record<CategoryId, string> = {
  oscilloscope: 'Osiloskop',
  multimeter: 'Multimetre',
  spectrometer: 'Spektrometre',
  'thermal-camera': 'Termal kamera',
  microscope: 'Mikroskop',
  centrifuge: 'Santrifüj',
  pipette: 'Pipet',
  laser: 'Lazer',
  sensor: 'Sensör',
  'power-supply': 'Güç kaynağı',
  'signal-generator': 'Sinyal üreteci',
  balance: 'Hassas terazi',
};

export const brands = [
  'Norda',
  'Ölçek',
  'Vektra',
  'Lumen8',
  'Kuvars',
  'Helio',
  'Tarama',
  'Axion',
] as const;

export const regions = ['marmara', 'ege', 'akdeniz', 'ic-anadolu', 'karadeniz', 'dogu'] as const;
export type Region = (typeof regions)[number];

export const regionLabels: Record<Region, string> = {
  marmara: 'Marmara',
  ege: 'Ege',
  akdeniz: 'Akdeniz',
  'ic-anadolu': 'İç Anadolu',
  karadeniz: 'Karadeniz',
  dogu: 'Doğu',
};

export const channels = ['web', 'mobile', 'dealer', 'tender'] as const;
export type Channel = (typeof channels)[number];

export const channelLabels: Record<Channel, string> = {
  web: 'Web',
  mobile: 'Mobil',
  dealer: 'Bayi',
  tender: 'İhale',
};

export const orderStatuses = ['delivered', 'shipped', 'processing', 'cancelled'] as const;
export type OrderStatus = (typeof orderStatuses)[number];

export const orderStatusLabels: Record<OrderStatus, string> = {
  delivered: 'Teslim edildi',
  shipped: 'Kargoda',
  processing: 'Hazırlanıyor',
  cancelled: 'İptal',
};
