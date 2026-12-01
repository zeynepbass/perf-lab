import { wrap } from 'comlink';
import type { AnalizArayuzu } from './analizArayuzu';

async function baglan(): Promise<AnalizArayuzu> {
  if (typeof Worker === 'undefined') {
    const { analizArayuzuOlustur } = await import('./analizArayuzu');
    return analizArayuzuOlustur();
  }
  const isci = new Worker(new URL('./analiz.isci.ts', import.meta.url), { type: 'module' });
  const uzak = wrap<AnalizArayuzu>(isci);
  return {
    hazirla: () => uzak.hazirla(),
    ozetle: (filtreler) => uzak.ozetle(filtreler),
    sayfayiOku: (filtreler, kayma, sinir) => uzak.sayfayiOku(filtreler, kayma, sinir),
    grup: (istek) => uzak.grup(istek),
  };
}

let baglanti: Promise<AnalizArayuzu> | null = null;

function bagli() {
  baglanti ??= baglan();
  return baglanti;
}

export const analiz: AnalizArayuzu = {
  hazirla: async () => (await bagli()).hazirla(),
  ozetle: async (filtreler) => (await bagli()).ozetle(filtreler),
  sayfayiOku: async (filtreler, kayma, sinir) =>
    (await bagli()).sayfayiOku(filtreler, kayma, sinir),
  grup: async (istek) => (await bagli()).grup(istek),
};

export function analiziSifirla() {
  baglanti = null;
}
