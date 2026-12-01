import { describe, expect, it } from 'vitest';
import { incele } from './temizlik-taramasi.mjs';

const icindekiTurler = (yol, metin) => incele(yol, metin).map(({ cins }) => cins);

describe('temizlik taraması', () => {
  it('satır ve blok yorumlarını bildirir', () => {
    expect(icindekiTurler('a.ts', 'const a = 1; // not')).toEqual(['yorum']);
    expect(icindekiTurler('a.ts', '/* not */ const a = 1;')).toEqual(['yorum']);
  });

  it('jsx ifadelerindeki yorumları bildirir', () => {
    expect(icindekiTurler('a.tsx', 'const a = <p>{/* not */}</p>;')).toEqual(['yorum']);
  });

  it('console erişimini her biçimde bildirir', () => {
    expect(icindekiTurler('a.ts', 'console.log(1);')).toEqual(['console']);
    expect(icindekiTurler('a.ts', 'globalThis["console"].log(1);')).toEqual(['console']);
  });

  it('eğik çizgi içeren adres, regex, şablon ve jsx metnini kabul eder', () => {
    const kaynak = [
      'const url = "https://example.com";',
      'const pattern = /\\/\\//;',
      'const path = `//${url}/* */`;',
      'const node = <p>https://example.com</p>;',
    ].join('\n');
    expect(icindekiTurler('a.tsx', kaynak)).toEqual([]);
  });

  it('stil, işaretleme ve iş akışı yorumlarını bildirir', () => {
    expect(icindekiTurler('a.css', '/* not */')).toEqual(['yorum']);
    expect(icindekiTurler('a.html', '<!-- not -->')).toEqual(['yorum']);
    expect(icindekiTurler('a.yml', 'name: x\n# not')).toEqual(['yorum']);
  });
});
