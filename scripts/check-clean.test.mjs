import { describe, expect, it } from 'vitest';
import { inspect } from './check-clean.mjs';

const kindsIn = (path, text) => inspect(path, text).map(({ kind }) => kind);

describe('check-clean', () => {
  it('reports line and block comments', () => {
    expect(kindsIn('a.ts', 'const a = 1; // note')).toEqual(['comment']);
    expect(kindsIn('a.ts', '/* note */ const a = 1;')).toEqual(['comment']);
  });

  it('reports comments inside jsx expressions', () => {
    expect(kindsIn('a.tsx', 'const a = <p>{/* note */}</p>;')).toEqual(['comment']);
  });

  it('reports console access in every form', () => {
    expect(kindsIn('a.ts', 'console.log(1);')).toEqual(['console']);
    expect(kindsIn('a.ts', 'globalThis["console"].log(1);')).toEqual(['console']);
  });

  it('accepts urls, regular expressions, templates and jsx text containing slashes', () => {
    const source = [
      'const url = "https://example.com";',
      'const pattern = /\\/\\//;',
      'const path = `//${url}/* */`;',
      'const node = <p>https://example.com</p>;',
    ].join('\n');
    expect(kindsIn('a.tsx', source)).toEqual([]);
  });

  it('reports comments in stylesheets, markup and workflows', () => {
    expect(kindsIn('a.css', '/* note */')).toEqual(['comment']);
    expect(kindsIn('a.html', '<!-- note -->')).toEqual(['comment']);
    expect(kindsIn('a.yml', 'name: x\n# note')).toEqual(['comment']);
  });
});
