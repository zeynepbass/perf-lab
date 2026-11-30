import { useLayoutEffect, useRef, useState } from 'react';

export function useElementWidth<Element extends HTMLElement>() {
  const elementRef = useRef<Element>(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    setWidth(element.offsetWidth);
    const observer = new ResizeObserver(() => setWidth(element.offsetWidth));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { elementRef, width };
}
