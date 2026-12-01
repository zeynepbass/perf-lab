export function ogeyiDegistir<Oge>(maddeler: readonly Oge[], madde: Oge): Oge[] {
  return maddeler.includes(madde)
    ? maddeler.filter((aday) => aday !== madde)
    : [...maddeler, madde];
}
