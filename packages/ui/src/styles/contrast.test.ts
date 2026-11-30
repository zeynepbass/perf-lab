import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const tokens = readFileSync(join(import.meta.dirname, 'tokens.css'), 'utf8');

type Palette = Record<string, string>;

function paletteFor(theme: 'dark' | 'light'): Palette {
  const block = tokens.split(`[data-theme='${theme}']`)[1]?.split('}')[0] ?? '';
  return Object.fromEntries(
    [...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/g)].map(([, name, hex]) => [name, hex]),
  );
}

function luminance(hex: string) {
  const channels = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255);
  const [red = 0, green = 0, blue = 0] = channels.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(palette: Palette, foreground: string, background: string) {
  const [lighter = 0, darker = 0] = [
    luminance(palette[foreground] ?? ''),
    luminance(palette[background] ?? ''),
  ].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

const surfaces = ['canvas', 'surface', 'raised', 'sunken'];
const textTokens = [
  'ink',
  'ink-muted',
  'ink-subtle',
  'signal-text',
  'heat-text',
  'danger-text',
  'ok-text',
];
const markTokens = ['signal-mark', 'heat-mark', 'line-strong'];

describe.each(['dark', 'light'] as const)('%s theme contrast', (theme) => {
  const palette = paletteFor(theme);

  it.each(textTokens.flatMap((text) => surfaces.map((surface) => [text, surface])))(
    '%s on %s meets AA for text',
    (text = '', surface = '') => {
      expect(contrast(palette, text, surface)).toBeGreaterThanOrEqual(4.5);
    },
  );

  it.each(markTokens)('%s on surface meets AA for graphics', (mark) => {
    expect(contrast(palette, mark, 'surface')).toBeGreaterThanOrEqual(3);
  });

  it('keeps accent fills readable', () => {
    expect(contrast(palette, 'signal-ink', 'signal')).toBeGreaterThanOrEqual(4.5);
    expect(contrast(palette, 'heat-ink', 'heat')).toBeGreaterThanOrEqual(4.5);
  });
});
