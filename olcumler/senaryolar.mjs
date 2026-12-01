import { sondaBetigi } from './sonda.mjs';

const GORUNUM_ALANI = { width: 1440, height: 900 };
const AG = {
  offline: false,
  latency: 40,
  downloadThroughput: (10 * 1024 * 1024) / 8,
  uploadThroughput: (5 * 1024 * 1024) / 8,
};
const ISLEMCI_YAVASLATMASI = 4;
const KILOBAYT = 1024;
const HAZIR_ZAMAN_ASIMI = 45_000;

const sondayiOku = (sayfa) => sayfa.evaluate(() => globalThis.__sonda.oku());
const sondayiSifirla = (sayfa) => sayfa.evaluate(() => globalThis.__sonda.sifirla());

async function sayfayiAc(tarayici) {
  const baglam = await tarayici.newContext({ viewport: GORUNUM_ALANI, serviceWorkers: 'block' });
  await baglam.addInitScript({ content: sondaBetigi });
  const sayfa = await baglam.newPage();
  sayfa.setDefaultTimeout(HAZIR_ZAMAN_ASIMI);
  const oturum = await baglam.newCDPSession(sayfa);
  await oturum.send('Network.enable');
  await oturum.send('Network.emulateNetworkConditions', AG);
  await oturum.send('Emulation.setCPUThrottlingRate', { rate: ISLEMCI_YAVASLATMASI });

  const aktarimlar = [];
  const yanitlar = new Map();
  oturum.on('Network.responseReceived', ({ requestId: istekKimligi, type: tur, response: yanit }) =>
    yanitlar.set(istekKimligi, { type: tur, url: yanit.url }),
  );
  oturum.on('Network.loadingFinished', ({ requestId: istekKimligi, encodedDataLength }) => {
    const yanit = yanitlar.get(istekKimligi);
    if (yanit) aktarimlar.push({ ...yanit, size: encodedDataLength });
  });

  const aktarilan = (tur) =>
    aktarimlar
      .filter((aktarim) => !tur || aktarim.type === tur)
      .reduce((toplam, { size: olcu }) => toplam + olcu, 0) / KILOBAYT;

  return { sayfa, aktarilan, kapat: () => baglam.close() };
}

async function durulmayiBekle(sayfa) {
  await sayfa.waitForLoadState('networkidle');
  await sayfa.waitForTimeout(1_500);
}

async function kataloguAc(tarayici, tabanAdres) {
  const oturum = await sayfayiAc(tarayici);
  await oturum.sayfa.goto(tabanAdres);
  await oturum.sayfa.waitForSelector('main article');
  await durulmayiBekle(oturum.sayfa);
  return oturum;
}

async function kataloguOlc(tarayici, tabanAdres) {
  const { sayfa, aktarilan, kapat } = await kataloguAc(tarayici, tabanAdres);
  const yukle = await sondayiOku(sayfa);
  const yuklemeOlcumleri = {
    ttfb: yukle.TTFB,
    katalogFcp: yukle.FCP,
    katalogLcp: yukle.LCP,
    katalogCls: yukle.CLS ?? 0,
    katalogTbt: yukle.engellemeSuresi,
    katalogUzunGorevler: yukle.uzunGorevler,
    katalogAktarimi: aktarilan(),
    ilkJs: aktarilan('Script'),
    yaziTipiAktarimi: aktarilan('Font'),
    katalogDom: yukle.uygulama.domDugumleri,
  };

  const arama = sayfa.getByRole('searchbox', { name: 'Ürün ara' });
  await arama.click();
  await durulmayiBekle(sayfa);
  await sondayiSifirla(sayfa);
  await arama.pressSequentially('osiloskop', { delay: 80 });
  await sayfa.waitForFunction(
    () => new URLSearchParams(location.search).get('sorgu') === 'osiloskop',
  );
  await durulmayiBekle(sayfa);
  const aranirken = await sondayiOku(sayfa);
  await kapat();

  return {
    ...yuklemeOlcumleri,
    aramaInp: aranirken.INP ?? 0,
    aramaUzunGorevler: aranirken.uzunGorevler,
    aramaCizimleri: aranirken.uygulama.kimligeGoreCizimler['urun-karti'] ?? 0,
  };
}

async function favoriyiOlc(tarayici, tabanAdres) {
  const { sayfa, kapat } = await kataloguAc(tarayici, tabanAdres);
  await sondayiSifirla(sayfa);
  await sayfa.locator('main article button').first().click();
  await durulmayiBekle(sayfa);
  const favori = await sondayiOku(sayfa);
  await kapat();
  return {
    favoriInp: favori.INP ?? 0,
    favoriCizimleri: favori.uygulama.kimligeGoreCizimler['urun-karti'] ?? 0,
  };
}

async function kaydirmayiOlc(tarayici, tabanAdres) {
  const { sayfa, kapat } = await kataloguAc(tarayici, tabanAdres);
  await sayfa.mouse.move(900, 500);
  for (let adim = 0; adim < 8; adim += 1) {
    await sayfa.mouse.wheel(0, 30_000);
    await sayfa.waitForTimeout(1_000);
  }
  await durulmayiBekle(sayfa);
  const { uygulama } = await sondayiOku(sayfa);
  await kapat();
  return { kaydirilanDom: uygulama.domDugumleri };
}

async function ayrintiyiOlc(tarayici, tabanAdres) {
  const { sayfa, aktarilan, kapat } = await sayfayiAc(tarayici);
  await sayfa.goto(`${tabanAdres}?yonlendir=${encodeURIComponent('/urunler/u-00004')}`);
  await sayfa.waitForSelector('main h1');
  await durulmayiBekle(sayfa);
  const { LCP, CLS } = await sondayiOku(sayfa);
  const ayrintiGorselleri = aktarilan('Image');
  await kapat();
  return { ayrintiLcp: LCP, ayrintiCls: CLS ?? 0, ayrintiGorselleri };
}

async function hesaplamayiOlc(tarayici, tabanAdres) {
  const { sayfa, kapat } = await sayfayiAc(tarayici);
  await sayfa.goto(`${tabanAdres}hesaplama/`);
  await sayfa.getByText('Henüz sonuç yok').waitFor();
  await sayfa.getByRole('radio', { name: '500' }).click();
  await durulmayiBekle(sayfa);
  await sondayiSifirla(sayfa);
  await sayfa.getByRole('button', { name: 'Hesapla' }).click();
  await sayfa.waitForSelector('main table');
  await durulmayiBekle(sayfa);
  const { INP, uzunGorevler, engellemeSuresi } = await sondayiOku(sayfa);
  await kapat();
  return {
    hesaplamaInp: INP ?? 0,
    hesaplamaUzunGorevler: uzunGorevler,
    hesaplamaTbt: engellemeSuresi,
  };
}

async function gezinmeyiZamanla(sayfa, baglantiAdi, secici) {
  const baglantiOgesi = sayfa.getByRole('link', { name: baglantiAdi });
  await baglantiOgesi.hover();
  await sayfa.waitForTimeout(600);
  const gecenSure = sayfa.evaluate((hedef) => globalThis.__sonda.gecenSureyiOlc(hedef), secici);
  await sayfa.waitForTimeout(100);
  await sayfa.mouse.down();
  await sayfa.mouse.up();
  return gecenSure;
}

async function gezinmeyiOlc(tarayici, tabanAdres) {
  const { sayfa, kapat } = await kataloguAc(tarayici, tabanAdres);
  const panoyaGecis = await gezinmeyiZamanla(sayfa, 'Siparişler', '[role="table"] [role="cell"]');
  await durulmayiBekle(sayfa);
  const katalogaDonus = await gezinmeyiZamanla(sayfa, 'Katalog', 'main article');
  await kapat();
  return { panoyaGecis, katalogaDonus };
}

export const senaryolar = [
  kataloguOlc,
  favoriyiOlc,
  kaydirmayiOlc,
  ayrintiyiOlc,
  hesaplamayiOlc,
  gezinmeyiOlc,
];

export const kosullar = {
  gorunumAlani: GORUNUM_ALANI,
  islemciYavaslatmasi: ISLEMCI_YAVASLATMASI,
  agGecikmesi: AG.latency,
  indirmeMbps: 10,
};
