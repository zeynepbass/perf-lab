import AxeBuilder from '@axe-core/playwright';
import { expect, test } from './fixtures';

const pages = [
  { name: 'catalog', path: '', ready: 'article' },
  { name: 'product', path: 'products/p-00001', ready: 'main h1' },
  { name: 'dashboard', path: 'dashboard/', ready: '[role="table"] [role="cell"]' },
  { name: 'compute', path: 'compute/', ready: 'main h2' },
  { name: 'settings', path: 'settings/', ready: 'main h2' },
  { name: 'not found', path: 'bilinmeyen', ready: 'main h2' },
];

for (const theme of ['dark', 'light']) {
  for (const { name, path, ready } of pages) {
    test(`${name} has no axe violations in ${theme} theme`, async ({ openApp, page }) => {
      await page.addInitScript(
        (value) => localStorage.setItem('perf-lab:settings', JSON.stringify({ theme: value })),
        theme,
      );
      await openApp(path);
      await page.locator(ready).first().waitFor();
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(
        violations.map(({ id, nodes }) => `${id}: ${nodes[0]?.html ?? ''} (${nodes.length})`),
      ).toEqual([]);
    });
  }
}
