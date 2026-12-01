import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sonuclariKarsilastir } from '../olcumler/rapor.mjs';
import { teknikler } from '../olcumler/teknikler.mjs';

const kok = fileURLToPath(new URL('..', import.meta.url));
const sonucKlasoru = join(kok, 'olcumler/sonuclar');
const BASLANGIC = '00-baslangic';

function raporuOku(ad) {
  const yol = join(sonucKlasoru, `${ad}.json`);
  return existsSync(yol) ? JSON.parse(readFileSync(yol, 'utf8')) : null;
}

function markdownTablosu(baslikMetinleri, satirlar) {
  const hiza = baslikMetinleri.map((_, sira) => (sira === 0 ? ':--' : '--:'));
  return [baslikMetinleri, hiza, ...satirlar]
    .map((hucreler) => `| ${hucreler.join(' | ')} |`)
    .join('\n');
}

function bolgeyiDegistir(yol, bolge, icerik) {
  if (!existsSync(yol)) return;
  const basla = `<!-- ${bolge}:baslangic -->`;
  const son = `<!-- ${bolge}:bitis -->`;
  const metin = readFileSync(yol, 'utf8');
  const baslangic = metin.indexOf(basla);
  const bitis = metin.indexOf(son);
  if (baslangic === -1 || bitis === -1) return;
  writeFileSync(
    yol,
    `${metin.slice(0, baslangic + basla.length)}\n\n${icerik}\n\n${metin.slice(bitis)}`,
  );
}

function ortamiAnlat({ ortam, olcumZamani }) {
  const tarih = olcumZamani.slice(0, 10);
  const { kosular, tarayici, islemci, islemciYavaslatmasi, indirmeMbps, agGecikmesi } = ortam;
  return `${tarih}, ${tarayici}, ${islemci}, ${islemciYavaslatmasi}x işlemci yavaşlatma, ${indirmeMbps} Mbps / ${agGecikmesi} ms ağ, ${kosular} koşunun medyanı.`;
}

function genelBakisiYaz() {
  const rapor = raporuOku('son');
  if (!rapor) return;
  const satirlar = sonuclariKarsilastir(rapor.sonuclar.yavas, rapor.sonuclar.hizli).map(
    ({ etiket, oncesi, sonrasi, degisim }) => [etiket, oncesi, sonrasi, degisim],
  );
  const tablo = markdownTablosu(['Metrik', 'Yavaş', 'Hızlı', 'İyileşme'], satirlar);
  bolgeyiDegistir(
    join(kok, 'README.md'),
    'sonuclar',
    `${tablo}\n\n<sub>${ortamiAnlat(rapor)}</sub>`,
  );
}

function teknigiCiz({ kimlik, olcumler }, oncekiKimlik) {
  const oncesi = raporuOku(`teknikler/${oncekiKimlik}`);
  const sonrasi = raporuOku(`teknikler/${kimlik}`);
  if (!oncesi || !sonrasi) return null;
  const satirlar = sonuclariKarsilastir(
    oncesi.sonuclar.hizli,
    sonrasi.sonuclar.hizli,
    olcumler,
  ).map(({ etiket, oncesi: baslangic, sonrasi: bitis, degisim }) => [
    etiket,
    baslangic,
    bitis,
    degisim,
  ]);
  return `${markdownTablosu(['Metrik', 'Önce', 'Sonra', 'Fark'], satirlar)}\n\n<sub>${ortamiAnlat(sonrasi)}</sub>`;
}

function teknikleriYaz() {
  teknikler.forEach((teknik, sira) => {
    const icerik = teknigiCiz(teknik, teknikler[sira - 1]?.kimlik ?? BASLANGIC);
    if (!icerik) return;
    bolgeyiDegistir(join(kok, 'belgeler/teknikler', `${teknik.kimlik}.md`), 'olcum', icerik);
    bolgeyiDegistir(join(kok, 'README.md'), teknik.kimlik, icerik);
  });
}

genelBakisiYaz();
teknikleriYaz();
