import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { extname } from 'node:path';
import ts from 'typescript';

const SCRIPT_EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.mjs', '.cjs', '.jsx', '.mts', '.cts']);
const COMMENT_KINDS = new Set([
  ts.SyntaxKind.SingleLineCommentTrivia,
  ts.SyntaxKind.MultiLineCommentTrivia,
  ts.SyntaxKind.ShebangTrivia,
]);
const TEXT_COMMENT_PATTERNS = new Map([
  ['.css', /\/\*/g],
  ['.html', /<!--/g],
  ['.yml', /^\s*#/gm],
  ['.yaml', /^\s*#/gm],
]);

function listTrackedFiles() {
  const output = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], {
    encoding: 'utf8',
  });
  return output
    .split('\n')
    .filter((path) => path && existsSync(path) && !path.startsWith('pnpm-lock'));
}

function lineOf(text, position) {
  return text.slice(0, position).split('\n').length;
}

function scanTrivia(sourceFile, start, end, report) {
  if (end <= start) return;
  const scanner = ts.createScanner(
    ts.ScriptTarget.Latest,
    false,
    sourceFile.languageVariant,
    sourceFile.text.slice(start, end),
  );
  let token = scanner.scan();
  while (token !== ts.SyntaxKind.EndOfFileToken) {
    if (COMMENT_KINDS.has(token)) report(start + scanner.getTokenStart(), 'comment');
    token = scanner.scan();
  }
}

function isConsoleAccess(node) {
  if (ts.isIdentifier(node)) return node.text === 'console';
  return (
    ts.isElementAccessExpression(node) &&
    ts.isStringLiteralLike(node.argumentExpression) &&
    node.argumentExpression.text === 'console'
  );
}

function scriptKindFor(path) {
  if (path.endsWith('x')) return ts.ScriptKind.TSX;
  return /\.[mc]?js$/.test(path) ? ts.ScriptKind.JS : ts.ScriptKind.TS;
}

export function inspectScript(path, text) {
  const violations = [];
  const report = (position, kind) => violations.push({ path, line: lineOf(text, position), kind });
  const sourceFile = ts.createSourceFile(
    path,
    text,
    ts.ScriptTarget.Latest,
    true,
    scriptKindFor(path),
  );

  const visit = (node) => {
    if (isConsoleAccess(node)) report(node.getStart(sourceFile), 'console');
    const children = node.getChildren(sourceFile);
    if (children.length === 0 && node.kind !== ts.SyntaxKind.JsxText) {
      scanTrivia(sourceFile, node.getFullStart(), node.getStart(sourceFile), report);
    }
    children.forEach(visit);
  };

  visit(sourceFile);
  return violations;
}

export function inspectText(path, text) {
  const pattern = TEXT_COMMENT_PATTERNS.get(extname(path));
  if (!pattern) return [];
  return [...text.matchAll(pattern)].map((match) => ({
    path,
    line: lineOf(text, match.index),
    kind: 'comment',
  }));
}

export function inspect(path, text) {
  return SCRIPT_EXTENSIONS.has(extname(path)) ? inspectScript(path, text) : inspectText(path, text);
}

function run() {
  const inspected = listTrackedFiles().filter(
    (path) => SCRIPT_EXTENSIONS.has(extname(path)) || TEXT_COMMENT_PATTERNS.has(extname(path)),
  );
  const violations = inspected.flatMap((path) => inspect(path, readFileSync(path, 'utf8')));
  violations.forEach(({ path, line, kind }) => process.stderr.write(`${path}:${line} ${kind}\n`));
  process.stdout.write(`${inspected.length} files inspected, ${violations.length} violations\n`);
  process.exit(violations.length === 0 ? 0 : 1);
}

if (import.meta.url === `file://${process.argv[1]}`) run();
