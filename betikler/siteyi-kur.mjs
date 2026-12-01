import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sonuclariKarsilastir } from '../olcumler/rapor.mjs';

const kok = fileURLToPath(new URL('..', import.meta.url));
const ciktiKlasoru = join(kok, '.site');
const uygulamalar = ['yavas', 'hizli'];
const sabitRotalar = ['pano', 'hesaplama', 'ayarlar'];

rmSync(ciktiKlasoru, { recursive: true, force: true });
mkdirSync(ciktiKlasoru, { recursive: true });
cpSync(join(kok, 'site'), ciktiKlasoru, { recursive: true });

uygulamalar.forEach((uygulama) => {
  const dagitim = join(kok, 'uygulamalar', uygulama, 'dist');
  if (!existsSync(dagitim)) return;
  const hedef = join(ciktiKlasoru, uygulama);
  cpSync(dagitim, hedef, { recursive: true });
  rmSync(join(hedef, '.vite'), { recursive: true, force: true });
  const kabuk = readFileSync(join(dagitim, 'index.html'));
  sabitRotalar.forEach((rota) => {
    mkdirSync(join(hedef, rota), { recursive: true });
    writeFileSync(join(hedef, rota, 'index.html'), kabuk);
  });
});

function sonuclariCiz() {
  const yol = join(kok, 'olcumler/sonuclar/son.json');
  if (!existsSync(yol)) return '<p>Henüz ölçüm alınmadı.</p>';
  const { sonuclar } = JSON.parse(readFileSync(yol, 'utf8'));
  const satirlar = sonuclariKarsilastir(sonuclar.yavas, sonuclar.hizli)
    .map(
      ({ etiket, oncesi, sonrasi, degisim }) =>
        `<tr><th scope="row">${etiket}</th><td class="deger-yavas">${oncesi}</td><td class="deger-hizli">${sonrasi}</td><td>${degisim}</td></tr>`,
    )
    .join('');
  return `<div class="kaydir" role="region" aria-labelledby="sonuclar-baslik" tabindex="0"><table><thead><tr><th scope="col">Metrik</th><th scope="col">Yavaş</th><th scope="col">Hızlı</th><th scope="col">Fark</th></tr></thead><tbody>${satirlar}</tbody></table></div>`;
}

const karsilama = join(ciktiKlasoru, 'index.html');
writeFileSync(karsilama, readFileSync(karsilama, 'utf8').replace('{{sonuclar}}', sonuclariCiz()));

const storybook = join(kok, 'paketler/arayuz/storybook-static');
if (existsSync(storybook)) cpSync(storybook, join(ciktiKlasoru, 'storybook'), { recursive: true });

writeFileSync(join(ciktiKlasoru, '.nojekyll'), '');
