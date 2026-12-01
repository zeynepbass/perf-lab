import type { BuildOptions, PluginOption, UserConfigFnObject } from 'vite';

export type UygulamaSurumu = 'yavas' | 'hizli';

export function uygulamaYapilandirmasiOlustur(secenekler: {
  surum: UygulamaSurumu;
  uygulamaAdresi: string;
  derleme?: BuildOptions;
  eklentiler?: PluginOption[];
}): UserConfigFnObject;
