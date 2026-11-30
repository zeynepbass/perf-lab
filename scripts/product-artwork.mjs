const WIDTH = 1600;
const HEIGHT = 1200;

const rect = (x, y, width, height, radius, fill, extra = '') =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}" ${extra}/>`;
const circle = (x, y, radius, fill, extra = '') =>
  `<circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}" ${extra}/>`;
const line = (d, stroke, width, extra = '') =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const label = (x, y, text, size, fill) =>
  `<text x="${x}" y="${y}" font-family="monospace" font-size="${size}" font-weight="700" fill="${fill}">${text}</text>`;
const times = (count, draw) => Array.from({ length: count }, (_, index) => draw(index)).join('');
const knob = (x, y, radius) =>
  circle(x, y + 8, radius, '#000', 'opacity=".35"') +
  circle(x, y, radius, 'url(#metal)') +
  circle(x, y, radius * 0.72, 'url(#body)') +
  line(`M${x} ${y - radius * 0.65}v${radius * 0.4}`, 'var-accent', 6);

const wave = (x, y, width, amplitude, cycles) =>
  times(160, (index) => {
    const ratio = index / 159;
    const height = Math.sin(ratio * Math.PI * 2 * cycles) * amplitude * (0.6 + 0.4 * ratio);
    return `${index === 0 ? 'M' : 'L'}${x + ratio * width} ${y + height}`;
  });

const screen = (x, y, width, height) =>
  rect(x, y, width, height, 14, '#07090b') +
  times(9, (index) => line(`M${x + ((index + 1) * width) / 10} ${y}v${height}`, '#1d2a22', 2)) +
  times(5, (index) => line(`M${x} ${y + ((index + 1) * height) / 6}h${width}`, '#1d2a22', 2));

const instruments = {
  oscilloscope: () =>
    rect(280, 320, 1040, 600, 36, 'url(#body)') +
    screen(330, 380, 620, 420) +
    line(wave(330, 590, 620, 130, 4), 'var-accent', 8, 'filter="url(#glow)"') +
    line(wave(330, 680, 620, 40, 11), '#63d4ff', 5, 'opacity=".8"') +
    times(6, (i) => knob(1050 + (i % 2) * 150, 440 + Math.floor(i / 2) * 140, 46)) +
    times(
      4,
      (i) => circle(1010 + i * 80, 850, 22, 'url(#metal)') + circle(1010 + i * 80, 850, 9, '#000'),
    ),
  multimeter: () =>
    rect(530, 180, 540, 840, 60, 'var-accent') +
    rect(560, 210, 480, 780, 44, 'url(#body)') +
    rect(610, 270, 380, 200, 16, '#b9c7a6') +
    label(634, 402, '12.047', 88, '#1b2416') +
    circle(800, 690, 150, 'url(#metal)') +
    circle(800, 690, 118, 'url(#body)') +
    line('M800 690L870 600', 'var-accent', 14) +
    times(3, (i) => circle(670 + i * 130, 920, 30, '#050607')),
  spectrometer: () =>
    rect(240, 400, 1120, 460, 40, 'url(#body)') +
    rect(300, 460, 460, 330, 20, '#0a0c0f') +
    times(24, (i) =>
      rect(
        330 + i * 17,
        760 - 250 * Math.exp(-((i - 13) ** 2) / 40) - 10,
        10,
        250 * Math.exp(-((i - 13) ** 2) / 40) + 10,
        2,
        `hsl(${280 - i * 12} 85% 60%)`,
      ),
    ) +
    line('M1360 620L1600 540', '#fff', 6, 'opacity=".7"') +
    rect(860, 470, 400, 220, 24, '#0b0d10') +
    circle(1060, 580, 74, 'url(#lens)') +
    times(5, (i) => rect(870 + i * 80, 750, 56, 32, 8, 'url(#metal)')),
  'thermal-camera': () =>
    rect(690, 560, 230, 440, 50, 'url(#body)', 'transform="rotate(8 800 700)"') +
    rect(420, 280, 760, 360, 70, 'url(#body)') +
    circle(570, 460, 130, 'url(#metal)') +
    circle(570, 460, 100, 'url(#lens)') +
    rect(780, 330, 340, 260, 18, 'url(#thermal)') +
    line('M950 400v120M890 460h120', '#fff', 4) +
    label(800, 570, '36.8', 40, '#fff'),
  microscope: () =>
    rect(480, 920, 640, 90, 36, 'url(#body)') +
    line('M980 940Q1120 560 820 360', 'url(#body)', 100) +
    rect(640, 180, 130, 420, 40, 'url(#metal)', 'transform="rotate(-14 700 400)"') +
    rect(655, 130, 110, 120, 20, '#0a0c0e', 'transform="rotate(-14 700 400)"') +
    rect(560, 740, 420, 46, 12, 'url(#metal)') +
    rect(700, 610, 60, 110, 14, 'url(#metal)') +
    circle(730, 762, 22, 'var-accent', 'filter="url(#glow)"') +
    knob(1010, 800, 56),
  centrifuge: () =>
    rect(380, 520, 840, 480, 60, 'url(#body)') +
    `<ellipse cx="800" cy="520" rx="380" ry="130" fill="url(#metal)"/><ellipse cx="800" cy="520" rx="320" ry="102" fill="#07090b"/>` +
    times(12, (i) => {
      const angle = (i / 12) * Math.PI * 2;
      return `<ellipse cx="${800 + Math.cos(angle) * 230}" cy="${520 + Math.sin(angle) * 70}" rx="30" ry="17" fill="var-accent" opacity="${0.35 + (i / 12) * 0.65}"/>`;
    }) +
    circle(800, 516, 40, 'url(#metal)') +
    rect(520, 740, 320, 150, 16, '#0a0c0f') +
    label(550, 845, '15000', 84, 'var-accent') +
    knob(1030, 815, 70),
  pipette: () =>
    times(3, (i) => {
      const x = 560 + i * 200;
      const hue = ['var-accent', '#63d4ff', '#f7f7f2'][i];
      return (
        rect(x - 22, 160 + i * 30, 44, 90, 16, hue) +
        rect(x - 48, 240 + i * 30, 96, 360, 40, 'url(#body)') +
        rect(x - 30, 330 + i * 30, 60, 110, 8, '#0a0c0f') +
        rect(x - 22, 590 + i * 30, 44, 190, 10, 'url(#metal)') +
        line(
          `M${x - 14} ${770 + i * 30}L${x} ${990 + i * 30}L${x + 14} ${770 + i * 30}`,
          '#dfe6ee',
          8,
          'opacity=".75"',
        )
      );
    }),
  laser: () =>
    line('M620 600H1600', 'var-accent', 60, 'opacity=".18" filter="url(#glow)"') +
    line('M620 600H1600', '#fff', 8, 'filter="url(#glow)"') +
    rect(180, 480, 460, 240, 30, 'url(#body)') +
    times(7, (i) => rect(220 + i * 46, 500, 16, 200, 6, '#0b0d10')) +
    rect(620, 550, 70, 100, 12, 'url(#metal)') +
    rect(1040, 440, 40, 320, 10, 'url(#metal)', 'transform="rotate(45 1060 600)"') +
    line('M1060 600V120', 'var-accent', 16, 'opacity=".8" filter="url(#glow)"') +
    rect(980, 760, 160, 240, 16, 'url(#body)'),
  sensor: () =>
    line('M800 760C800 980 420 900 360 1200', '#0b0d10', 44) +
    rect(640, 300, 320, 460, 60, 'url(#metal)') +
    rect(680, 350, 240, 250, 24, 'url(#body)') +
    circle(800, 475, 84, 'url(#lens)') +
    circle(800, 680, 18, 'var-accent', 'filter="url(#glow)"') +
    times(4, (i) =>
      circle(
        800,
        475,
        150 + i * 70,
        'none',
        `stroke="var-accent" stroke-width="4" opacity="${0.5 - i * 0.1}"`,
      ),
    ),
  'power-supply': () =>
    rect(260, 360, 1080, 560, 30, 'url(#body)') +
    rect(310, 420, 420, 200, 16, '#0a0c0f') +
    label(340, 560, '24.00', 120, 'var-accent') +
    rect(310, 650, 420, 200, 16, '#0a0c0f') +
    label(340, 790, '3.150', 120, '#ff9a4d') +
    times(4, (i) => knob(860 + (i % 2) * 190, 510 + Math.floor(i / 2) * 170, 62)) +
    times(
      3,
      (i) =>
        circle(1230, 480 + i * 150, 38, ['#d8433b', '#3a3f47', '#111'][i]) +
        circle(1230, 480 + i * 150, 14, 'url(#metal)'),
    ),
  'signal-generator': () =>
    rect(260, 420, 1080, 420, 30, 'url(#body)') +
    screen(310, 480, 480, 250) +
    line(
      'M320 660L400 540L480 660L560 540L640 660L720 540L780 630',
      'var-accent',
      8,
      'filter="url(#glow)"',
    ) +
    times(12, (i) =>
      rect(850 + (i % 4) * 78, 490 + Math.floor(i / 4) * 78, 58, 50, 10, 'url(#metal)'),
    ) +
    knob(1250, 560, 60) +
    times(
      2,
      (i) => circle(1200 + i * 90, 760, 26, 'url(#metal)') + circle(1200 + i * 90, 760, 10, '#000'),
    ),
  balance: () =>
    rect(420, 720, 760, 270, 40, 'url(#body)') +
    rect(520, 260, 560, 460, 12, '#cfe3f5', 'opacity=".12" stroke="#dfe6ee" stroke-width="5"') +
    `<ellipse cx="800" cy="690" rx="190" ry="36" fill="url(#metal)"/>` +
    rect(740, 560, 120, 120, 14, 'var-accent', 'opacity=".9"') +
    rect(560, 800, 480, 120, 14, '#b9c7a6') +
    label(588, 884, '86.4127 g', 72, '#1b2416'),
};

const hues = {
  oscilloscope: 72,
  multimeter: 38,
  spectrometer: 265,
  'thermal-camera': 18,
  microscope: 190,
  centrifuge: 158,
  pipette: 205,
  laser: 132,
  sensor: 48,
  'power-supply': 8,
  'signal-generator': 84,
  balance: 222,
};

export const artworkSize = { width: WIDTH, height: HEIGHT };
export const artworkNames = Object.keys(instruments);

export function drawProduct(name) {
  const hue = hues[name];
  const accent = `hsl(${hue} 90% 60%)`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
<defs>
<radialGradient id="studio" cx=".38" cy=".3" r=".95"><stop offset="0" stop-color="hsl(${hue} 22% 46%)"/><stop offset=".55" stop-color="hsl(${hue} 20% 22%)"/><stop offset="1" stop-color="hsl(${hue} 24% 9%)"/></radialGradient>
<linearGradient id="body" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#4a515b"/><stop offset=".5" stop-color="#2a2f36"/><stop offset="1" stop-color="#16191e"/></linearGradient>
<linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef1f4"/><stop offset=".45" stop-color="#9aa3ad"/><stop offset=".6" stop-color="#6b737d"/><stop offset="1" stop-color="#c6ccd3"/></linearGradient>
<radialGradient id="lens" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#dff2ff"/><stop offset=".3" stop-color="${accent}"/><stop offset="1" stop-color="#05070a"/></radialGradient>
<linearGradient id="thermal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1c0d55"/><stop offset=".4" stop-color="#b3257a"/><stop offset=".7" stop-color="#ff8a2b"/><stop offset="1" stop-color="#fff2a8"/></linearGradient>
<filter id="glow" x="-20%" y="-20%" width="140%" height="140%" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="36"/></filter>
</defs>
<rect width="${WIDTH}" height="${HEIGHT}" fill="url(#studio)"/>
<ellipse cx="800" cy="1010" rx="600" ry="80" fill="#000" opacity=".5" filter="url(#soft)"/>
${instruments[name]().replaceAll('var-accent', accent)}
</svg>`;
}
