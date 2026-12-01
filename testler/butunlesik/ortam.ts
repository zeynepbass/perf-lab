import { siparisUret, urunUret } from '@perf-lab/veri/ureticiler';

export const urunler = urunUret(240);
export const siparisler = siparisUret(urunler, 400);

type Yanitlayici = (yol: string) => Response;

function jsonYaniti(govde: unknown) {
  return new Response(JSON.stringify(govde), { headers: { 'content-type': 'application/json' } });
}

const veriKumesiniSun: Yanitlayici = (yol) => {
  if (yol.endsWith('urunler.json')) return jsonYaniti(urunler);
  if (yol.endsWith('siparisler.json')) return jsonYaniti(siparisler);
  return new Response(null, { status: 404 });
};

export function agTaklidi(yanitla: Yanitlayici = veriKumesiniSun) {
  const getirmeTaklidi = vi.fn((girdi: RequestInfo | URL) =>
    Promise.resolve(yanitla(String(girdi))),
  );
  vi.stubGlobal('fetch', getirmeTaklidi);
  return getirmeTaklidi;
}

export function kesisimTaklidi() {
  const geriCagrilar = new Set<() => void>();
  class SahteKesisimGozlemcisi {
    private readonly tetikleyici: () => void;
    constructor(geriCagri: (kayitlar: { isIntersecting: boolean }[]) => void) {
      this.tetikleyici = () => geriCagri([{ isIntersecting: true }]);
    }
    observe() {
      geriCagrilar.add(this.tetikleyici);
    }
    disconnect() {
      geriCagrilar.delete(this.tetikleyici);
    }
  }
  vi.stubGlobal('IntersectionObserver', SahteKesisimGozlemcisi);
  return () => [...geriCagrilar].forEach((tetikleyici) => tetikleyici());
}

export function yerlesimTaklidi() {
  const olculer = { offsetHeight: 800, offsetWidth: 1200, clientHeight: 800, clientWidth: 1200 };
  Object.entries(olculer).forEach(([ozellik, deger]) => {
    Object.defineProperty(HTMLElement.prototype, ozellik, { configurable: true, value: deger });
  });
  vi.stubGlobal('scrollTo', vi.fn());
}
