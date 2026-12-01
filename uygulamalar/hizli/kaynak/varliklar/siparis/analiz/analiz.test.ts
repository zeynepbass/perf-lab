import { varsayilanSiparisFiltreleri } from '@perf-lab/veri';
import { siparisler, agTaklidi } from '../../../../../../testler/butunlesik/ortam';
import { analiz, analiziSifirla } from './analizIstemcisi';

beforeEach(() => {
  analiziSifirla();
  agTaklidi();
});

afterEach(() => vi.unstubAllGlobals());

describe('analitik istemcisi', () => {
  it('veri kümesini bir kez okur', async () => {
    const ag = agTaklidi();
    expect(await analiz.hazirla()).toBe(siparisler.length);
    await analiz.hazirla();
    expect(ag).toHaveBeenCalledTimes(2);
  });

  it('aynı eşleşmeyi özetler ve sayfalar', async () => {
    const filtreler = { ...varsayilanSiparisFiltreleri, bolge: 'marmara' as const };
    const ozet = await analiz.ozetle(filtreler);
    const sayfa = await analiz.sayfayiOku(filtreler, 0, 10);
    expect(ozet.siparisSayisi).toBeGreaterThan(0);
    expect(ozet.bolgeler).toHaveLength(1);
    expect(sayfa.every(({ bolge }) => bolge === 'marmara')).toBe(true);
  });

  it('siparişleri gruplar ve süreyi bildirir', async () => {
    const { rapor, sure } = await analiz.grup({ boyut: 'kanal', ornekleme: 10 });
    expect(rapor.orneklemBoyutu).toBe(siparisler.length);
    expect(sure).toBeGreaterThanOrEqual(0);
  });

  it('başarısız istekten sonra yeniden dener', async () => {
    agTaklidi(() => new Response(null, { status: 500 }));
    await expect(analiz.hazirla()).rejects.toThrow('500');
    agTaklidi();
    expect(await analiz.hazirla()).toBe(siparisler.length);
  });
});
