const GENISLIK = 1600;
const YUKSEKLIK = 1200;

const dikdortgen = (x, y, genislik, yukseklik, yaricap, dolgu, ek = '') =>
  `<rect x="${x}" y="${y}" width="${genislik}" height="${yukseklik}" rx="${yaricap}" fill="${dolgu}" ${ek}/>`;
const cember = (x, y, yaricap, dolgu, ek = '') =>
  `<circle cx="${x}" cy="${y}" r="${yaricap}" fill="${dolgu}" ${ek}/>`;
const cizgi = (d, stroke, genislik, ek = '') =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${genislik}" stroke-linecap="round" stroke-linejoin="round" ${ek}/>`;
const etiket = (x, y, metin, olcu, dolgu) =>
  `<text x="${x}" y="${y}" font-family="monospace" font-size="${olcu}" font-weight="700" fill="${dolgu}">${metin}</text>`;
const zamanlar = (adet, ciz) => Array.from({ length: adet }, (_, sira) => ciz(sira)).join('');
const dugme = (x, y, yaricap) =>
  cember(x, y + 8, yaricap, '#000', 'opacity=".35"') +
  cember(x, y, yaricap, 'url(#metal)') +
  cember(x, y, yaricap * 0.72, 'url(#govde)') +
  cizgi(`M${x} ${y - yaricap * 0.65}v${yaricap * 0.4}`, 'var-vurgu', 6);

const dalga = (x, y, genislik, genlik, devirler) =>
  zamanlar(160, (sira) => {
    const katsayi = sira / 159;
    const yukseklik = Math.sin(katsayi * Math.PI * 2 * devirler) * genlik * (0.6 + 0.4 * katsayi);
    return `${sira === 0 ? 'M' : 'L'}${x + katsayi * genislik} ${y + yukseklik}`;
  });

const ekran = (x, y, genislik, yukseklik) =>
  dikdortgen(x, y, genislik, yukseklik, 14, '#07090b') +
  zamanlar(9, (sira) =>
    cizgi(`M${x + ((sira + 1) * genislik) / 10} ${y}v${yukseklik}`, '#1d2a22', 2),
  ) +
  zamanlar(5, (sira) =>
    cizgi(`M${x} ${y + ((sira + 1) * yukseklik) / 6}h${genislik}`, '#1d2a22', 2),
  );

const cihazlar = {
  osiloskop: () =>
    dikdortgen(280, 320, 1040, 600, 36, 'url(#govde)') +
    ekran(330, 380, 620, 420) +
    cizgi(dalga(330, 590, 620, 130, 4), 'var-vurgu', 8, 'filter="url(#parilti)"') +
    cizgi(dalga(330, 680, 620, 40, 11), '#63d4ff', 5, 'opacity=".8"') +
    zamanlar(6, (i) => dugme(1050 + (i % 2) * 150, 440 + Math.floor(i / 2) * 140, 46)) +
    zamanlar(
      4,
      (i) => cember(1010 + i * 80, 850, 22, 'url(#metal)') + cember(1010 + i * 80, 850, 9, '#000'),
    ),
  multimetre: () =>
    dikdortgen(530, 180, 540, 840, 60, 'var-vurgu') +
    dikdortgen(560, 210, 480, 780, 44, 'url(#govde)') +
    dikdortgen(610, 270, 380, 200, 16, '#b9c7a6') +
    etiket(634, 402, '12.047', 88, '#1b2416') +
    cember(800, 690, 150, 'url(#metal)') +
    cember(800, 690, 118, 'url(#govde)') +
    cizgi('M800 690L870 600', 'var-vurgu', 14) +
    zamanlar(3, (i) => cember(670 + i * 130, 920, 30, '#050607')),
  spektrometre: () =>
    dikdortgen(240, 400, 1120, 460, 40, 'url(#govde)') +
    dikdortgen(300, 460, 460, 330, 20, '#0a0c0f') +
    zamanlar(24, (i) =>
      dikdortgen(
        330 + i * 17,
        760 - 250 * Math.exp(-((i - 13) ** 2) / 40) - 10,
        10,
        250 * Math.exp(-((i - 13) ** 2) / 40) + 10,
        2,
        `hsl(${280 - i * 12} 85% 60%)`,
      ),
    ) +
    cizgi('M1360 620L1600 540', '#fff', 6, 'opacity=".7"') +
    dikdortgen(860, 470, 400, 220, 24, '#0b0d10') +
    cember(1060, 580, 74, 'url(#mercek)') +
    zamanlar(5, (i) => dikdortgen(870 + i * 80, 750, 56, 32, 8, 'url(#metal)')),
  'termal-kamera': () =>
    dikdortgen(690, 560, 230, 440, 50, 'url(#govde)', 'transform="rotate(8 800 700)"') +
    dikdortgen(420, 280, 760, 360, 70, 'url(#govde)') +
    cember(570, 460, 130, 'url(#metal)') +
    cember(570, 460, 100, 'url(#mercek)') +
    dikdortgen(780, 330, 340, 260, 18, 'url(#termal)') +
    cizgi('M950 400v120M890 460h120', '#fff', 4) +
    etiket(800, 570, '36.8', 40, '#fff'),
  mikroskop: () =>
    dikdortgen(480, 920, 640, 90, 36, 'url(#govde)') +
    cizgi('M980 940Q1120 560 820 360', 'url(#govde)', 100) +
    dikdortgen(640, 180, 130, 420, 40, 'url(#metal)', 'transform="rotate(-14 700 400)"') +
    dikdortgen(655, 130, 110, 120, 20, '#0a0c0e', 'transform="rotate(-14 700 400)"') +
    dikdortgen(560, 740, 420, 46, 12, 'url(#metal)') +
    dikdortgen(700, 610, 60, 110, 14, 'url(#metal)') +
    cember(730, 762, 22, 'var-vurgu', 'filter="url(#parilti)"') +
    dugme(1010, 800, 56),
  santrifuj: () =>
    dikdortgen(380, 520, 840, 480, 60, 'url(#govde)') +
    `<ellipse cx="800" cy="520" rx="380" ry="130" fill="url(#metal)"/><ellipse cx="800" cy="520" rx="320" ry="102" fill="#07090b"/>` +
    zamanlar(12, (i) => {
      const aci = (i / 12) * Math.PI * 2;
      return `<ellipse cx="${800 + Math.cos(aci) * 230}" cy="${520 + Math.sin(aci) * 70}" rx="30" ry="17" fill="var-vurgu" opacity="${0.35 + (i / 12) * 0.65}"/>`;
    }) +
    cember(800, 516, 40, 'url(#metal)') +
    dikdortgen(520, 740, 320, 150, 16, '#0a0c0f') +
    etiket(550, 845, '15000', 84, 'var-vurgu') +
    dugme(1030, 815, 70),
  pipet: () =>
    zamanlar(3, (i) => {
      const x = 560 + i * 200;
      const renkTonu = ['var-vurgu', '#63d4ff', '#f7f7f2'][i];
      return (
        dikdortgen(x - 22, 160 + i * 30, 44, 90, 16, renkTonu) +
        dikdortgen(x - 48, 240 + i * 30, 96, 360, 40, 'url(#govde)') +
        dikdortgen(x - 30, 330 + i * 30, 60, 110, 8, '#0a0c0f') +
        dikdortgen(x - 22, 590 + i * 30, 44, 190, 10, 'url(#metal)') +
        cizgi(
          `M${x - 14} ${770 + i * 30}L${x} ${990 + i * 30}L${x + 14} ${770 + i * 30}`,
          '#dfe6ee',
          8,
          'opacity=".75"',
        )
      );
    }),
  lazer: () =>
    cizgi('M620 600H1600', 'var-vurgu', 60, 'opacity=".18" filter="url(#parilti)"') +
    cizgi('M620 600H1600', '#fff', 8, 'filter="url(#parilti)"') +
    dikdortgen(180, 480, 460, 240, 30, 'url(#govde)') +
    zamanlar(7, (i) => dikdortgen(220 + i * 46, 500, 16, 200, 6, '#0b0d10')) +
    dikdortgen(620, 550, 70, 100, 12, 'url(#metal)') +
    dikdortgen(1040, 440, 40, 320, 10, 'url(#metal)', 'transform="rotate(45 1060 600)"') +
    cizgi('M1060 600V120', 'var-vurgu', 16, 'opacity=".8" filter="url(#parilti)"') +
    dikdortgen(980, 760, 160, 240, 16, 'url(#govde)'),
  algilayici: () =>
    cizgi('M800 760C800 980 420 900 360 1200', '#0b0d10', 44) +
    dikdortgen(640, 300, 320, 460, 60, 'url(#metal)') +
    dikdortgen(680, 350, 240, 250, 24, 'url(#govde)') +
    cember(800, 475, 84, 'url(#mercek)') +
    cember(800, 680, 18, 'var-vurgu', 'filter="url(#parilti)"') +
    zamanlar(4, (i) =>
      cember(
        800,
        475,
        150 + i * 70,
        'none',
        `stroke="var-vurgu" stroke-width="4" opacity="${0.5 - i * 0.1}"`,
      ),
    ),
  'guc-kaynagi': () =>
    dikdortgen(260, 360, 1080, 560, 30, 'url(#govde)') +
    dikdortgen(310, 420, 420, 200, 16, '#0a0c0f') +
    etiket(340, 560, '24.00', 120, 'var-vurgu') +
    dikdortgen(310, 650, 420, 200, 16, '#0a0c0f') +
    etiket(340, 790, '3.150', 120, '#ff9a4d') +
    zamanlar(4, (i) => dugme(860 + (i % 2) * 190, 510 + Math.floor(i / 2) * 170, 62)) +
    zamanlar(
      3,
      (i) =>
        cember(1230, 480 + i * 150, 38, ['#d8433b', '#3a3f47', '#111'][i]) +
        cember(1230, 480 + i * 150, 14, 'url(#metal)'),
    ),
  'sinyal-ureteci': () =>
    dikdortgen(260, 420, 1080, 420, 30, 'url(#govde)') +
    ekran(310, 480, 480, 250) +
    cizgi(
      'M320 660L400 540L480 660L560 540L640 660L720 540L780 630',
      'var-vurgu',
      8,
      'filter="url(#parilti)"',
    ) +
    zamanlar(12, (i) =>
      dikdortgen(850 + (i % 4) * 78, 490 + Math.floor(i / 4) * 78, 58, 50, 10, 'url(#metal)'),
    ) +
    dugme(1250, 560, 60) +
    zamanlar(
      2,
      (i) => cember(1200 + i * 90, 760, 26, 'url(#metal)') + cember(1200 + i * 90, 760, 10, '#000'),
    ),
  terazi: () =>
    dikdortgen(420, 720, 760, 270, 40, 'url(#govde)') +
    dikdortgen(
      520,
      260,
      560,
      460,
      12,
      '#cfe3f5',
      'opacity=".12" stroke="#dfe6ee" stroke-width="5"',
    ) +
    `<ellipse cx="800" cy="690" rx="190" ry="36" fill="url(#metal)"/>` +
    dikdortgen(740, 560, 120, 120, 14, 'var-vurgu', 'opacity=".9"') +
    dikdortgen(560, 800, 480, 120, 14, '#b9c7a6') +
    etiket(588, 884, '86.4127 g', 72, '#1b2416'),
};

const renkTonlari = {
  osiloskop: 72,
  multimetre: 38,
  spektrometre: 265,
  'termal-kamera': 18,
  mikroskop: 190,
  santrifuj: 158,
  pipet: 205,
  lazer: 132,
  algilayici: 48,
  'guc-kaynagi': 8,
  'sinyal-ureteci': 84,
  terazi: 222,
};

export const cizimBoyutu = { genislik: GENISLIK, yukseklik: YUKSEKLIK };
export const cizimAdlari = Object.keys(cihazlar);

export function urunCiz(ad) {
  const renkTonu = renkTonlari[ad];
  const vurgu = `hsl(${renkTonu} 90% 60%)`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${GENISLIK}" height="${YUKSEKLIK}" viewBox="0 0 ${GENISLIK} ${YUKSEKLIK}">
<defs>
<radialGradient id="studyo" cx=".38" cy=".3" r=".95"><stop offset="0" stop-color="hsl(${renkTonu} 22% 46%)"/><stop offset=".55" stop-color="hsl(${renkTonu} 20% 22%)"/><stop offset="1" stop-color="hsl(${renkTonu} 24% 9%)"/></radialGradient>
<linearGradient id="govde" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#4a515b"/><stop offset=".5" stop-color="#2a2f36"/><stop offset="1" stop-color="#16191e"/></linearGradient>
<linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef1f4"/><stop offset=".45" stop-color="#9aa3ad"/><stop offset=".6" stop-color="#6b737d"/><stop offset="1" stop-color="#c6ccd3"/></linearGradient>
<radialGradient id="mercek" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#dff2ff"/><stop offset=".3" stop-color="${vurgu}"/><stop offset="1" stop-color="#05070a"/></radialGradient>
<linearGradient id="termal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1c0d55"/><stop offset=".4" stop-color="#b3257a"/><stop offset=".7" stop-color="#ff8a2b"/><stop offset="1" stop-color="#fff2a8"/></linearGradient>
<filter id="parilti" x="-20%" y="-20%" width="140%" height="140%" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="yumusak" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="36"/></filter>
</defs>
<rect width="${GENISLIK}" height="${YUKSEKLIK}" fill="url(#studyo)"/>
<ellipse cx="800" cy="1010" rx="600" ry="80" fill="#000" opacity=".5" filter="url(#yumusak)"/>
${cihazlar[ad]().replaceAll('var-vurgu', vurgu)}
</svg>`;
}
