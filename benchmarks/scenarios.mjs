import { probeScript } from './probe.mjs';

const VIEWPORT = { width: 1440, height: 900 };
const NETWORK = {
  offline: false,
  latency: 40,
  downloadThroughput: (10 * 1024 * 1024) / 8,
  uploadThroughput: (5 * 1024 * 1024) / 8,
};
const CPU_SLOWDOWN = 4;
const KILOBYTE = 1024;
const READY_TIMEOUT = 45_000;

const readProbe = (page) => page.evaluate(() => globalThis.__probe.read());
const resetProbe = (page) => page.evaluate(() => globalThis.__probe.reset());

async function openPage(browser) {
  const context = await browser.newContext({ viewport: VIEWPORT, serviceWorkers: 'block' });
  await context.addInitScript({ content: probeScript });
  const page = await context.newPage();
  page.setDefaultTimeout(READY_TIMEOUT);
  const session = await context.newCDPSession(page);
  await session.send('Network.enable');
  await session.send('Network.emulateNetworkConditions', NETWORK);
  await session.send('Emulation.setCPUThrottlingRate', { rate: CPU_SLOWDOWN });

  const transfers = [];
  const responses = new Map();
  session.on('Network.responseReceived', ({ requestId, type, response }) =>
    responses.set(requestId, { type, url: response.url }),
  );
  session.on('Network.loadingFinished', ({ requestId, encodedDataLength }) => {
    const response = responses.get(requestId);
    if (response) transfers.push({ ...response, size: encodedDataLength });
  });

  const transferred = (type) =>
    transfers
      .filter((transfer) => !type || transfer.type === type)
      .reduce((total, { size }) => total + size, 0) / KILOBYTE;

  return { page, transferred, close: () => context.close() };
}

async function settle(page) {
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1_500);
}

async function openCatalog(browser, baseUrl) {
  const session = await openPage(browser);
  await session.page.goto(baseUrl);
  await session.page.waitForSelector('main article');
  await settle(session.page);
  return session;
}

async function measureCatalog(browser, baseUrl) {
  const { page, transferred, close } = await openCatalog(browser, baseUrl);
  const load = await readProbe(page);
  const loadMetrics = {
    ttfb: load.TTFB,
    catalogFcp: load.FCP,
    catalogLcp: load.LCP,
    catalogCls: load.CLS ?? 0,
    catalogTbt: load.blockingTime,
    catalogLongTasks: load.longTasks,
    catalogTransfer: transferred(),
    initialJs: transferred('Script'),
    fontTransfer: transferred('Font'),
    catalogDom: load.app.domNodes,
  };

  const search = page.getByRole('searchbox', { name: 'Ürün ara' });
  await search.click();
  await settle(page);
  await resetProbe(page);
  await search.pressSequentially('osiloskop', { delay: 80 });
  await page.waitForFunction(
    () => new URLSearchParams(location.search).get('query') === 'osiloskop',
  );
  await settle(page);
  const searching = await readProbe(page);
  await close();

  return {
    ...loadMetrics,
    searchInp: searching.INP ?? 0,
    searchLongTasks: searching.longTasks,
    searchRenders: searching.app.rendersById['product-card'] ?? 0,
  };
}

async function measureFavorite(browser, baseUrl) {
  const { page, close } = await openCatalog(browser, baseUrl);
  await resetProbe(page);
  await page.locator('main article button').first().click();
  await settle(page);
  const favorite = await readProbe(page);
  await close();
  return {
    favoriteInp: favorite.INP ?? 0,
    favoriteRenders: favorite.app.rendersById['product-card'] ?? 0,
  };
}

async function measureScroll(browser, baseUrl) {
  const { page, close } = await openCatalog(browser, baseUrl);
  await page.mouse.move(900, 500);
  for (let step = 0; step < 8; step += 1) {
    await page.mouse.wheel(0, 30_000);
    await page.waitForTimeout(1_000);
  }
  await settle(page);
  const { app } = await readProbe(page);
  await close();
  return { scrolledDom: app.domNodes };
}

async function measureDetail(browser, baseUrl) {
  const { page, transferred, close } = await openPage(browser);
  await page.goto(`${baseUrl}?redirect=${encodeURIComponent('/products/p-00004')}`);
  await page.waitForSelector('main h1');
  await settle(page);
  const { LCP, CLS } = await readProbe(page);
  const detailImages = transferred('Image');
  await close();
  return { detailLcp: LCP, detailCls: CLS ?? 0, detailImages };
}

async function measureCompute(browser, baseUrl) {
  const { page, close } = await openPage(browser);
  await page.goto(`${baseUrl}compute/`);
  await page.getByText('Henüz sonuç yok').waitFor();
  await page.getByRole('radio', { name: '500' }).click();
  await settle(page);
  await resetProbe(page);
  await page.getByRole('button', { name: 'Hesapla' }).click();
  await page.waitForSelector('main table');
  await settle(page);
  const { INP, longTasks, blockingTime } = await readProbe(page);
  await close();
  return { computeInp: INP ?? 0, computeLongTasks: longTasks, computeTbt: blockingTime };
}

async function timeNavigation(page, linkName, selector) {
  const link = page.getByRole('link', { name: linkName });
  await link.hover();
  await page.waitForTimeout(600);
  const elapsed = page.evaluate((target) => globalThis.__probe.timeUntil(target), selector);
  await page.waitForTimeout(100);
  await page.mouse.down();
  await page.mouse.up();
  return elapsed;
}

async function measureNavigation(browser, baseUrl) {
  const { page, close } = await openCatalog(browser, baseUrl);
  const dashboardNavigation = await timeNavigation(
    page,
    'Siparişler',
    '[role="table"] [role="cell"]',
  );
  await settle(page);
  const catalogReturn = await timeNavigation(page, 'Katalog', 'main article');
  await close();
  return { dashboardNavigation, catalogReturn };
}

export const scenarios = [
  measureCatalog,
  measureFavorite,
  measureScroll,
  measureDetail,
  measureCompute,
  measureNavigation,
];

export const conditions = {
  viewport: VIEWPORT,
  cpuSlowdown: CPU_SLOWDOWN,
  latency: NETWORK.latency,
  downloadMbps: 10,
};
