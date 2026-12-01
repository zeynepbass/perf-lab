import { act, render, screen } from '@testing-library/react';
import { OlcumCubugu } from './OlcumCubugu';
import { etkilesimleriGozle } from './etkilesimleriGozle';
import { CizimSondasi } from './CizimSondasi';
import { olcumDeposuOlustur, olcumleriAc, olcumDeposu } from './depo';

type GozlemciGeriCagrisi = (liste: { getEntries: () => unknown[] }) => void;

function gozlemciTaklidi() {
  let bildir: GozlemciGeriCagrisi = () => undefined;
  class SahteGozlemci {
    static supportedEntryTypes = ['event'];
    constructor(geriCagri: GozlemciGeriCagrisi) {
      bildir = geriCagri;
    }
    observe = vi.fn();
    disconnect = vi.fn();
  }
  vi.stubGlobal('PerformanceObserver', SahteGozlemci);
  return (kayitlar: unknown[]) => bildir({ getEntries: () => kayitlar });
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
  olcumDeposu.sifirla();
});

describe('ölçüm deposu', () => {
  it('çizimleri sonda başına sayar', () => {
    const depo = olcumDeposuOlustur();
    depo.cizimKaydet('kart', 2);
    depo.cizimKaydet('kart', 3);
    depo.cizimKaydet('tablo', 1);
    expect(depo.goruntu()).toMatchObject({
      cizimSayisi: 3,
      cizimSuresi: 6,
      kimligeGoreCizimler: { kart: 2, tablo: 1 },
    });
  });

  it('etkileşim geçmişini sınırlı tutar', () => {
    const depo = olcumDeposuOlustur();
    Array.from({ length: 40 }, (_, sira) => depo.etkilesimKaydet(sira));
    expect(depo.goruntu().etkilesimler).toHaveLength(24);
    expect(depo.goruntu().sonEtkilesim).toBe(39);
  });

  it('anlık görüntü ve sıfırlamayı ölçüm araçlarına açar', () => {
    olcumleriAc();
    olcumDeposu.cizimKaydet('kart', 1);
    expect(window.__laboratuvar?.goruntu().cizimSayisi).toBe(1);
    window.__laboratuvar?.sifirla();
    expect(window.__laboratuvar?.goruntu().cizimSayisi).toBe(0);
  });
});

describe('CizimSondasi', () => {
  it('alt ağacının çizimini kaydeder', () => {
    render(
      <CizimSondasi kimlik="sonda">
        <p>içerik</p>
      </CizimSondasi>,
    );
    expect(olcumDeposu.goruntu().kimligeGoreCizimler.sonda).toBe(1);
  });
});

describe('etkilesimleriGozle', () => {
  it('etkileşim başına en uzun süreyi bildirir, sıradan olayları atlar', () => {
    const gonder = gozlemciTaklidi();
    const sureler: number[] = [];
    const ayril = etkilesimleriGozle((sure) => sureler.push(sure));
    gonder([
      { interactionId: 1, duration: 24 },
      { interactionId: 1, duration: 56 },
      { interactionId: 0, duration: 400 },
    ]);
    expect(sureler).toEqual([56]);
    ayril();
  });

  it('event timing desteği yoksa bir şey yapmaz', () => {
    vi.stubGlobal('PerformanceObserver', undefined);
    expect(() => etkilesimleriGozle(() => undefined)()).not.toThrow();
  });
});

describe('OlcumCubugu', () => {
  it('canlı değerleri gösterir', () => {
    vi.useFakeTimers();
    const gonder = gozlemciTaklidi();
    render(<OlcumCubugu />);
    gonder([{ interactionId: 3, duration: 312 }]);
    act(() => vi.advanceTimersByTime(800));
    expect(screen.getByRole('region', { name: 'Canlı metrikler' })).toHaveTextContent('312ms');
    expect(screen.getByRole('img', { name: 'Son etkileşim süreleri' })).toBeInTheDocument();
  });
});
