import { prefetchHandlers, prefetchPage, registerPrefetch } from './pagePrefetch';

function stubConnection(saveData: boolean) {
  Object.defineProperty(navigator, 'connection', { configurable: true, value: { saveData } });
}

describe('page prefetch', () => {
  it('runs the registered prefetch on intent', () => {
    stubConnection(false);
    const prefetch = vi.fn();
    registerPrefetch('dashboard', prefetch);
    prefetchHandlers('dashboard').onPointerEnter();
    prefetchHandlers('dashboard').onFocus();
    expect(prefetch).toHaveBeenCalledTimes(2);
  });

  it('respects the data saver preference and unknown pages', () => {
    stubConnection(true);
    const prefetch = vi.fn();
    registerPrefetch('compute', prefetch);
    prefetchPage('compute');
    stubConnection(false);
    prefetchPage('settings');
    expect(prefetch).not.toHaveBeenCalled();
  });
});
