export function restoreDeepLink(basePath: string) {
  const params = new URLSearchParams(window.location.search);
  const target = params.get('redirect');
  if (!target || !target.startsWith('/') || target.startsWith('//')) return;
  window.history.replaceState(null, '', `${basePath.replace(/\/$/, '')}${target}`);
}
