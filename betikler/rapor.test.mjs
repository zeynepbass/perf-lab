import { describe, expect, it } from 'vitest';
import { olcumler } from '../olcumler/olcumler.mjs';
import { sonuclariKarsilastir, degisimiAnlat, olcumBicimle } from '../olcumler/rapor.mjs';

describe('ölçüm raporu', () => {
  it('birimleri biçimlendirir', () => {
    expect(olcumBicimle('ms', 1234.4)).toBe('1.234 ms');
    expect(olcumBicimle('kb', 10.25)).toBe('10,3 KB');
    expect(olcumBicimle('skor', 0.1)).toBe('0,100');
  });

  it('iyileşme, gerileme ve eşitliği dürüstçe anlatır', () => {
    expect(degisimiAnlat(200, 100)).toBe('−%50');
    expect(degisimiAnlat(100, 150)).toBe('+%50');
    expect(degisimiAnlat(0, 0)).toBe('değişmedi');
    expect(degisimiAnlat(0, 5)).toBe('arttı');
    expect(degisimiAnlat(1000, 1)).toBe('−%99,9');
    expect(degisimiAnlat(10, 0)).toBe('−%100');
  });

  it('event timing tabanının altındaki etkileşimi temkinli bildirir', () => {
    const [satir] = sonuclariKarsilastir({ hesaplamaInp: 160 }, { hesaplamaInp: 0 }, [
      'hesaplamaInp',
    ]);
    expect(satir).toMatchObject({ oncesi: '160 ms', sonrasi: '< 16 ms', degisim: '−%90' });
  });

  it('daraltılmadıkça her metriği korur', () => {
    const degerler = Object.fromEntries(olcumler.map(({ kimlik }) => [kimlik, 1]));
    expect(sonuclariKarsilastir(degerler, degerler)).toHaveLength(olcumler.length);
    expect(sonuclariKarsilastir(degerler, degerler, ['aramaInp'])).toHaveLength(1);
  });
});
