export const routes = {
  catalog: '/',
  product: (id: string) => `/products/${id}`,
  dashboard: '/dashboard',
  compute: '/compute',
  settings: '/settings',
} as const;

export const routePatterns = {
  catalog: '/',
  product: '/products/:productId',
  dashboard: '/dashboard',
  compute: '/compute',
  settings: '/settings',
} as const;
