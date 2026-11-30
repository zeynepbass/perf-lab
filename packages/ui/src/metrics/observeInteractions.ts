type InteractionEntry = PerformanceEntry & { interactionId?: number };
type EventObserverInit = PerformanceObserverInit & { durationThreshold: number };

function longestPerInteraction(entries: readonly InteractionEntry[]) {
  const durations = new Map<number, number>();
  for (const { interactionId, duration } of entries) {
    if (!interactionId) continue;
    durations.set(interactionId, Math.max(duration, durations.get(interactionId) ?? 0));
  }
  return [...durations.values()];
}

export function observeInteractions(onInteraction: (duration: number) => void) {
  if (
    typeof PerformanceObserver === 'undefined' ||
    !PerformanceObserver.supportedEntryTypes?.includes('event')
  ) {
    return () => undefined;
  }
  const observer = new PerformanceObserver((list) => {
    longestPerInteraction(list.getEntries()).forEach(onInteraction);
  });
  const options: EventObserverInit = { type: 'event', durationThreshold: 16 };
  observer.observe(options);
  return () => observer.disconnect();
}
