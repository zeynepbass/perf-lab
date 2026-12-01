import { uygulamaYapilandirmasiOlustur } from '@perf-lab/yapilandirma/vite';
import { defineConfig } from 'vite';

export default defineConfig(
  uygulamaYapilandirmasiOlustur({ surum: 'yavas', uygulamaAdresi: import.meta.url }),
);
