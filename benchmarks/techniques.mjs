export const techniques = [
  {
    id: '01-virtualization',
    title: 'Liste sanallaştırma',
    metrics: ['catalogDom', 'scrolledDom', 'searchInp', 'favoriteInp'],
  },
  {
    id: '02-code-splitting',
    title: 'Route bazlı code splitting',
    metrics: ['initialJs', 'totalJs', 'catalogFcp'],
  },
  {
    id: '03-rerender',
    title: 'Re-render optimizasyonu',
    metrics: ['searchRenders', 'favoriteRenders', 'favoriteInp', 'searchInp'],
  },
  {
    id: '04-deferred-search',
    title: 'Ertelenmiş arama',
    metrics: ['searchInp', 'searchLongTasks', 'searchRenders'],
  },
  {
    id: '05-web-worker',
    title: 'Web Worker',
    metrics: ['computeInp', 'computeLongTasks', 'computeTbt', 'dashboardNavigation'],
  },
  {
    id: '06-images',
    title: 'Görsel optimizasyonu',
    metrics: [
      'catalogLcp',
      'catalogCls',
      'catalogTransfer',
      'detailLcp',
      'detailCls',
      'detailImages',
    ],
  },
  {
    id: '07-query-cache',
    title: 'Sorgu önbelleği ve prefetch',
    metrics: ['dashboardNavigation', 'catalogReturn'],
  },
  {
    id: '08-fonts',
    title: 'Font optimizasyonu',
    metrics: ['fontTransfer', 'catalogTransfer', 'catalogFcp', 'catalogLcp', 'detailLcp'],
  },
];
