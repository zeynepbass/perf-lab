import { generateOrders, generateProducts } from '@perf-lab/data/generators';

export const products = generateProducts(240);
export const orders = generateOrders(products, 400);

type Responder = (path: string) => Response;

function jsonResponse(body: unknown) {
  return new Response(JSON.stringify(body), { headers: { 'content-type': 'application/json' } });
}

const serveDataset: Responder = (path) => {
  if (path.endsWith('products.json')) return jsonResponse(products);
  if (path.endsWith('orders.json')) return jsonResponse(orders);
  return new Response(null, { status: 404 });
};

export function stubNetwork(respond: Responder = serveDataset) {
  const fetchStub = vi.fn((input: RequestInfo | URL) => Promise.resolve(respond(String(input))));
  vi.stubGlobal('fetch', fetchStub);
  return fetchStub;
}

export function stubIntersections() {
  const callbacks = new Set<() => void>();
  class FakeIntersectionObserver {
    private readonly trigger: () => void;
    constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
      this.trigger = () => callback([{ isIntersecting: true }]);
    }
    observe() {
      callbacks.add(this.trigger);
    }
    disconnect() {
      callbacks.delete(this.trigger);
    }
  }
  vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);
  return () => [...callbacks].forEach((trigger) => trigger());
}

export function stubLayout() {
  const sizes = { offsetHeight: 800, offsetWidth: 1200, clientHeight: 800, clientWidth: 1200 };
  Object.entries(sizes).forEach(([property, value]) => {
    Object.defineProperty(HTMLElement.prototype, property, { configurable: true, value });
  });
  vi.stubGlobal('scrollTo', vi.fn());
}
