import { SIPARIS_SAYFA_BOYUTU } from '@/varliklar/siparis/sorgular';

export function araliktakiSayfalar(ilk: number, sonuncu: number) {
  const baslangic = Math.floor(ilk / SIPARIS_SAYFA_BOYUTU);
  const bitis = Math.floor(Math.max(ilk, sonuncu) / SIPARIS_SAYFA_BOYUTU);
  return Array.from({ length: bitis - baslangic + 1 }, (_, sira) => baslangic + sira);
}

export function siparisiBul(sira: number) {
  return { sayfa: Math.floor(sira / SIPARIS_SAYFA_BOYUTU), yer: sira % SIPARIS_SAYFA_BOYUTU };
}
