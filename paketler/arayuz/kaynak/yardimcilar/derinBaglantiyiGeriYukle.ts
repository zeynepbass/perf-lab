export function derinBaglantiyiGeriYukle(tabanYolu: string) {
  const parametreler = new URLSearchParams(window.location.search);
  const hedef = parametreler.get('yonlendir');
  if (!hedef || !hedef.startsWith('/') || hedef.startsWith('//')) return;
  window.history.replaceState(null, '', `${tabanYolu.replace(/\/$/, '')}${hedef}`);
}
