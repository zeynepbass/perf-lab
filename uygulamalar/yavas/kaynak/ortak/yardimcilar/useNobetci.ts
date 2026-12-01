import { useEffect, useRef } from 'react';

export function useNobetci(ulasinca: () => void) {
  const nobetciRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const nobetci = nobetciRef.current;
    if (!nobetci) return;
    const gozlemci = new IntersectionObserver(
      (kayitlar) => {
        if (kayitlar.some(({ isIntersecting }) => isIntersecting)) ulasinca();
      },
      { rootMargin: '400px' },
    );
    gozlemci.observe(nobetci);
    return () => gozlemci.disconnect();
  });

  return nobetciRef;
}
