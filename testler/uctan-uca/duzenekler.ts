import { expect, test as taban } from '@playwright/test';

export type UygulamaSecenekleri = { uygulamaAdi: 'yavas' | 'hizli' };

type UygulamaDuzenegi = {
  uygulamayiAc: (yol?: string) => Promise<void>;
};

export const test = taban.extend<UygulamaDuzenegi & UygulamaSecenekleri>({
  uygulamaAdi: ['yavas', { option: true }],
  uygulamayiAc: async ({ page: sayfa, uygulamaAdi }, sagla) => {
    const hatalar: string[] = [];
    sayfa.on('pageerror', (hata) => hatalar.push(hata.message));
    await sagla(async (yol = '') => {
      await sayfa.goto(`/perf-lab/${uygulamaAdi}/${yol}`);
      await sayfa.getByRole('main').waitFor();
    });
    expect(hatalar).toEqual([]);
  },
});

export { expect };
