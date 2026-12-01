import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const webYasamsallari = readFileSync(
  fileURLToPath(new URL('./node_modules/web-vitals/dist/web-vitals.iife.js', import.meta.url)),
  'utf8',
);

function sondaKur() {
  const ENGELLEME_ESIGI = 50;
  const hal = { yasamsallar: {}, uzunGorevler: [] };
  const kaydet = (olcum) => {
    hal.yasamsallar[olcum.name] = olcum.value;
  };
  const secenekler = { reportAllChanges: true, durationThreshold: 0 };
  const { onCLS, onFCP, onINP, onLCP, onTTFB } = globalThis.webVitals;
  [onCLS, onFCP, onINP, onLCP, onTTFB].forEach((aboneOl) => aboneOl(kaydet, secenekler));

  new PerformanceObserver((liste) => {
    hal.uzunGorevler.push(...liste.getEntries().map(({ duration: sure }) => sure));
  }).observe({ type: 'longtask', buffered: true });

  globalThis.__sonda = {
    oku: () => ({
      ...hal.yasamsallar,
      uzunGorevler: hal.uzunGorevler.length,
      engellemeSuresi: hal.uzunGorevler.reduce(
        (toplam, sure) => toplam + Math.max(0, sure - ENGELLEME_ESIGI),
        0,
      ),
      uygulama: globalThis.__laboratuvar?.goruntu(),
    }),
    sifirla: () => {
      hal.uzunGorevler = [];
      delete hal.yasamsallar.INP;
      globalThis.__laboratuvar?.sifirla();
    },
    gecenSureyiOlc: (secici) =>
      new Promise((coz) => {
        addEventListener(
          'pointerdown',
          () => {
            const baslangicZamani = performance.now();
            const yokla = () => {
              if (document.querySelector(secici)) coz(performance.now() - baslangicZamani);
              else requestAnimationFrame(yokla);
            };
            requestAnimationFrame(yokla);
          },
          { once: true, capture: true },
        );
      }),
  };
}

export const sondaBetigi = `${webYasamsallari};globalThis.webVitals = webVitals;(${sondaKur.toString()})();`;
