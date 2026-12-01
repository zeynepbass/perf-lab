import { sutunSayisi, satirYuksekligiTahmini } from './izgaraGeometrisi';

describe('ızgara geometrisi', () => {
  it.each([
    [0, 2],
    [328, 2],
    [768, 3],
    [920, 4],
    [1400, 6],
  ])('%i pikseli %i sütuna yerleştirir', (genislik, sutunlar) => {
    expect(sutunSayisi(genislik)).toBe(sutunlar);
  });

  it('geniş kartlar için daha yüksek satır tahmin eder', () => {
    expect(satirYuksekligiTahmini(1400, 4)).toBeGreaterThan(satirYuksekligiTahmini(920, 4));
  });
});
