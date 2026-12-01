import { uygulamaYapilandirmasiOlustur } from '@perf-lab/yapilandirma/vite';
import { defineConfig } from 'vite';

export default defineConfig(
  uygulamaYapilandirmasiOlustur({
    surum: 'hizli',
    uygulamaAdresi: import.meta.url,
    derleme: {
      rollupOptions: {
        output: {
          manualChunks: (kimlik) =>
            /node_modules\/(react|react-dom|react-router|scheduler)\//.test(kimlik)
              ? 'kitaplik'
              : undefined,
        },
      },
    },
  }),
);
