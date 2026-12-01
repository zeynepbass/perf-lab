import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router';

const kendiGezinmesi = { kaynak: 'adres-filtreleri' };

const YAYIMLAMA_GECIKMESI = 250;

type FiltreCevirici<Filtreler> = {
  oku: (parametreler: URLSearchParams) => Filtreler;
  yaz: (filtreler: Filtreler) => URLSearchParams;
};

export function useAdresFiltreleri<Filtreler extends object>({
  oku,
  yaz,
}: FiltreCevirici<Filtreler>) {
  const [aramaParametreleri, aramaParametreleriniAyarla] = useSearchParams();
  const [filtreler, filtreleriAyarla] = useState(() => oku(aramaParametreleri));
  const yayimla = useRef(aramaParametreleriniAyarla);
  const yayimlanan = useRef(aramaParametreleri.toString());
  const arama = aramaParametreleri.toString();
  const { state: hal } = useLocation();
  const kendiGezinmesiMi = hal?.kaynak === kendiGezinmesi.kaynak;

  useEffect(() => {
    yayimla.current = aramaParametreleriniAyarla;
  }, [aramaParametreleriniAyarla]);

  useEffect(() => {
    if (kendiGezinmesiMi || arama === yayimlanan.current) return;
    yayimlanan.current = arama;
    filtreleriAyarla(oku(new URLSearchParams(arama)));
  }, [arama, oku, kendiGezinmesiMi]);

  useEffect(() => {
    const sonraki = yaz(filtreler);
    if (sonraki.toString() === yayimlanan.current) return;
    const zamanlayici = window.setTimeout(() => {
      yayimlanan.current = sonraki.toString();
      yayimla.current(sonraki, { replace: true, state: kendiGezinmesi });
    }, YAYIMLAMA_GECIKMESI);
    return () => window.clearTimeout(zamanlayici);
  }, [filtreler, yaz]);

  const filtreleriDegistir = useCallback((yama: Partial<Filtreler>) => {
    filtreleriAyarla((guncel) => ({ ...guncel, ...yama }));
  }, []);

  return { filtreler, filtreleriDegistir };
}
