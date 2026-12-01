import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { extname } from 'node:path';
import ts from 'typescript';

const BETIK_UZANTILARI = new Set(['.ts', '.tsx', '.js', '.mjs', '.cjs', '.jsx', '.mts', '.cts']);
const YORUM_TURLERI = new Set([
  ts.SyntaxKind.SingleLineCommentTrivia,
  ts.SyntaxKind.MultiLineCommentTrivia,
  ts.SyntaxKind.ShebangTrivia,
]);
const METIN_YORUM_KALIPLARI = new Map([
  ['.css', /\/\*/g],
  ['.html', /<!--/g],
  ['.yml', /^\s*#/gm],
  ['.yaml', /^\s*#/gm],
]);

function izlenenDosyalariListele() {
  const ciktiKlasoru = execFileSync(
    'git',
    ['ls-files', '--cached', '--others', '--exclude-standard'],
    {
      encoding: 'utf8',
    },
  );
  return ciktiKlasoru
    .split('\n')
    .filter((yol) => yol && existsSync(yol) && !yol.startsWith('pnpm-lock'));
}

function satirNo(metin, yer) {
  return metin.slice(0, yer).split('\n').length;
}

function bosluklariTara(kaynakDosya, basla, son, rapor) {
  if (son <= basla) return;
  const cozumleyici = ts.createScanner(
    ts.ScriptTarget.Latest,
    false,
    kaynakDosya.languageVariant,
    kaynakDosya.text.slice(basla, son),
  );
  let degisken = cozumleyici.scan();
  while (degisken !== ts.SyntaxKind.EndOfFileToken) {
    if (YORUM_TURLERI.has(degisken)) rapor(basla + cozumleyici.getTokenStart(), 'yorum');
    degisken = cozumleyici.scan();
  }
}

function konsolErisimiMi(dugum) {
  if (ts.isIdentifier(dugum)) return dugum.text === 'console';
  return (
    ts.isElementAccessExpression(dugum) &&
    ts.isStringLiteralLike(dugum.argumentExpression) &&
    dugum.argumentExpression.text === 'console'
  );
}

function betikTuru(yol) {
  if (yol.endsWith('x')) return ts.ScriptKind.TSX;
  return /\.[mc]?js$/.test(yol) ? ts.ScriptKind.JS : ts.ScriptKind.TS;
}

export function betigiIncele(yol, metin) {
  const ihlaller = [];
  const rapor = (yer, cins) => ihlaller.push({ yol, satir: satirNo(metin, yer), cins });
  const kaynakDosya = ts.createSourceFile(yol, metin, ts.ScriptTarget.Latest, true, betikTuru(yol));

  const ziyaretEt = (dugum) => {
    if (konsolErisimiMi(dugum)) rapor(dugum.getStart(kaynakDosya), 'console');
    const alt = dugum.getChildren(kaynakDosya);
    if (alt.length === 0 && dugum.kind !== ts.SyntaxKind.JsxText) {
      bosluklariTara(kaynakDosya, dugum.getFullStart(), dugum.getStart(kaynakDosya), rapor);
    }
    alt.forEach(ziyaretEt);
  };

  ziyaretEt(kaynakDosya);
  return ihlaller;
}

export function metniIncele(yol, metin) {
  const kalip = METIN_YORUM_KALIPLARI.get(extname(yol));
  if (!kalip) return [];
  return [...metin.matchAll(kalip)].map((eslesme) => ({
    yol,
    satir: satirNo(metin, eslesme.index),
    cins: 'yorum',
  }));
}

export function incele(yol, metin) {
  return BETIK_UZANTILARI.has(extname(yol)) ? betigiIncele(yol, metin) : metniIncele(yol, metin);
}

function kosu() {
  const incelenen = izlenenDosyalariListele().filter(
    (yol) => BETIK_UZANTILARI.has(extname(yol)) || METIN_YORUM_KALIPLARI.has(extname(yol)),
  );
  const ihlaller = incelenen.flatMap((yol) => incele(yol, readFileSync(yol, 'utf8')));
  ihlaller.forEach(({ yol, satir, cins }) => process.stderr.write(`${yol}:${satir} ${cins}\n`));
  process.stdout.write(`${incelenen.length} dosya tarandı, ${ihlaller.length} ihlal\n`);
  process.exit(ihlaller.length === 0 ? 0 : 1);
}

if (import.meta.url === `file://${process.argv[1]}`) kosu();
