export type Rastgele = {
  sonraki: () => number;
  tamSayi: (enAz: number, enCok: number) => number;
  sec: <Oge>(maddeler: readonly Oge[]) => Oge;
  agirlikli: <Oge>(kayitlar: readonly (readonly [Oge, number])[]) => Oge;
  olagan: () => number;
};

export function rastgeleOlustur(tohum: number): Rastgele {
  let hal = tohum >>> 0;

  const sonraki = () => {
    hal = (hal + 0x6d2b79f5) >>> 0;
    let karisik = Math.imul(hal ^ (hal >>> 15), 1 | hal);
    karisik = (karisik + Math.imul(karisik ^ (karisik >>> 7), 61 | karisik)) ^ karisik;
    return ((karisik ^ (karisik >>> 14)) >>> 0) / 4294967296;
  };

  const tamSayi = (enAz: number, enCok: number) =>
    enAz + Math.floor(sonraki() * (enCok - enAz + 1));

  const sec = <Oge>(maddeler: readonly Oge[]): Oge => {
    const madde = maddeler[tamSayi(0, maddeler.length - 1)];
    if (madde === undefined) throw new RangeError('Boş listeden seçim yapılamaz');
    return madde;
  };

  const agirlikli = <Oge>(kayitlar: readonly (readonly [Oge, number])[]): Oge => {
    const toplam = kayitlar.reduce((birikim, [, agirlik]) => birikim + agirlik, 0);
    let esik = sonraki() * toplam;
    for (const [madde, agirlik] of kayitlar) {
      esik -= agirlik;
      if (esik < 0) return madde;
    }
    return sec(kayitlar)[0];
  };

  const olagan = () => {
    const yaricap = Math.sqrt(-2 * Math.log(1 - sonraki()));
    return yaricap * Math.cos(2 * Math.PI * sonraki());
  };

  return { sonraki, tamSayi, sec, agirlikli, olagan };
}
