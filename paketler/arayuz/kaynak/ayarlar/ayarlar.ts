export const temalar = ['koyu', 'acik'] as const;
export const yogunluklar = ['rahat', 'sikisik'] as const;

export type Tema = (typeof temalar)[number];
export type Yogunluk = (typeof yogunluklar)[number];
export type Ayarlar = { tema: Tema; yogunluk: Yogunluk };

const DEPOLAMA_ANAHTARI = 'perf-lab:ayarlar';

export const varsayilanAyarlar: Ayarlar = { tema: 'koyu', yogunluk: 'rahat' };

function birisiMi<Deger extends string>(
  degerler: readonly Deger[],
  deger: unknown,
): deger is Deger {
  return degerler.some((aday) => aday === deger);
}

export function ayarlariOku(): Ayarlar {
  try {
    const saklanan: unknown = JSON.parse(localStorage.getItem(DEPOLAMA_ANAHTARI) ?? 'null');
    if (typeof saklanan !== 'object' || saklanan === null) return varsayilanAyarlar;
    const { tema, yogunluk }: { tema?: unknown; yogunluk?: unknown } = saklanan;
    return {
      tema: birisiMi(temalar, tema) ? tema : varsayilanAyarlar.tema,
      yogunluk: birisiMi(yogunluklar, yogunluk) ? yogunluk : varsayilanAyarlar.yogunluk,
    };
  } catch {
    return varsayilanAyarlar;
  }
}

export function ayarlariUygula({ tema, yogunluk }: Ayarlar) {
  Object.assign(document.documentElement.dataset, { tema, yogunluk });
}

export function ayarlariSakla(ayarlar: Ayarlar) {
  ayarlariUygula(ayarlar);
  try {
    localStorage.setItem(DEPOLAMA_ANAHTARI, JSON.stringify(ayarlar));
  } catch {
    return;
  }
}
