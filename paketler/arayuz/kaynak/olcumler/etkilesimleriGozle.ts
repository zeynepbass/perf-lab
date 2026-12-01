type EtkilesimKaydi = PerformanceEntry & { interactionId?: number };
type OlayGozlemcisiAyari = PerformanceObserverInit & { durationThreshold: number };

function etkilesimBasinaEnUzun(kayitlar: readonly EtkilesimKaydi[]) {
  const sureler = new Map<number, number>();
  for (const { interactionId, duration: sure } of kayitlar) {
    if (!interactionId) continue;
    sureler.set(interactionId, Math.max(sure, sureler.get(interactionId) ?? 0));
  }
  return [...sureler.values()];
}

export function etkilesimleriGozle(etkilesimOlunca: (sure: number) => void) {
  if (
    typeof PerformanceObserver === 'undefined' ||
    !PerformanceObserver.supportedEntryTypes?.includes('event')
  ) {
    return () => undefined;
  }
  const gozlemci = new PerformanceObserver((liste) => {
    etkilesimBasinaEnUzun(liste.getEntries()).forEach(etkilesimOlunca);
  });
  const secenekler: OlayGozlemcisiAyari = { type: 'event', durationThreshold: 16 };
  gozlemci.observe(secenekler);
  return () => gozlemci.disconnect();
}
