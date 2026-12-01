import { useLayoutEffect, useRef, useState } from 'react';

export function useOgeGenisligi<OgeTuru extends HTMLElement>() {
  const ogeRef = useRef<OgeTuru>(null);
  const [genislik, genisligiAyarla] = useState(0);

  useLayoutEffect(() => {
    const oge = ogeRef.current;
    if (!oge) return;
    genisligiAyarla(oge.offsetWidth);
    const gozlemci = new ResizeObserver(() => genisligiAyarla(oge.offsetWidth));
    gozlemci.observe(oge);
    return () => gozlemci.disconnect();
  }, []);

  return { ogeRef, genislik };
}
