import { restoreDeepLink } from '../lib/restoreDeepLink';
import { defaultSettings, readSettings, storeSettings } from './settings';

beforeEach(() => localStorage.clear());

describe('settings', () => {
  it('stores, applies and restores preferences', () => {
    storeSettings({ theme: 'light', density: 'compact' });
    expect(document.documentElement.dataset).toMatchObject({ theme: 'light', density: 'compact' });
    expect(readSettings()).toEqual({ theme: 'light', density: 'compact' });
  });

  it.each(['null', '{bad', '{"theme":"neon","density":1}'])('falls back for %s', (stored) => {
    localStorage.setItem('perf-lab:settings', stored);
    expect(readSettings()).toEqual(defaultSettings);
  });

  it('tolerates blocked storage', () => {
    const blocked = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    expect(() => storeSettings(defaultSettings)).not.toThrow();
    blocked.mockRestore();
  });
});

describe('restoreDeepLink', () => {
  it('replaces the url with the requested route', () => {
    window.history.replaceState(null, '', '/app/?redirect=%2Fproducts%2Fp-00001%3Ftab%3D1');
    restoreDeepLink('/app/');
    expect(window.location.pathname + window.location.search).toBe('/app/products/p-00001?tab=1');
  });

  it('ignores external targets', () => {
    window.history.replaceState(null, '', '/app/?redirect=%2F%2Fevil.example');
    restoreDeepLink('/app/');
    expect(window.location.pathname).toBe('/app/');
  });
});
