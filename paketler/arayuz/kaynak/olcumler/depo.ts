import type { ProfilerOnRenderCallback } from 'react';

const ETKILESIM_GECMISI = 24;

export type OlcumGoruntusu = {
  cizimSayisi: number;
  kimligeGoreCizimler: Record<string, number>;
  cizimSuresi: number;
  domDugumleri: number;
  sonEtkilesim: number | null;
  etkilesimler: readonly number[];
};

export type OlcumDeposu = ReturnType<typeof olcumDeposuOlustur>;

export function olcumDeposuOlustur() {
  let cizimSayisi = 0;
  let cizimSuresi = 0;
  let kimligeGoreCizimler = new Map<string, number>();
  let etkilesimler: number[] = [];

  return {
    cizimKaydet(kimlik: string, sure: number) {
      cizimSayisi += 1;
      cizimSuresi += sure;
      kimligeGoreCizimler.set(kimlik, (kimligeGoreCizimler.get(kimlik) ?? 0) + 1);
    },
    etkilesimKaydet(sure: number) {
      etkilesimler = [...etkilesimler, sure].slice(-ETKILESIM_GECMISI);
    },
    sifirla() {
      cizimSayisi = 0;
      cizimSuresi = 0;
      kimligeGoreCizimler = new Map();
      etkilesimler = [];
    },
    goruntu(): OlcumGoruntusu {
      return {
        cizimSayisi,
        kimligeGoreCizimler: Object.fromEntries(kimligeGoreCizimler),
        cizimSuresi,
        domDugumleri: document.getElementsByTagName('*').length,
        sonEtkilesim: etkilesimler.at(-1) ?? null,
        etkilesimler,
      };
    },
  };
}

export const olcumDeposu = olcumDeposuOlustur();

export const profilCiziminiKaydet: ProfilerOnRenderCallback = (kimlik, _evre, gercekSure) => {
  olcumDeposu.cizimKaydet(kimlik, gercekSure);
};

declare global {
  interface Window {
    __laboratuvar?: Pick<OlcumDeposu, 'goruntu' | 'sifirla'>;
  }
}

export function olcumleriAc() {
  window.__laboratuvar = { goruntu: olcumDeposu.goruntu, sifirla: olcumDeposu.sifirla };
}
