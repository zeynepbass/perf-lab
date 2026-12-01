import { Slider } from 'radix-ui';

type AralikKaydiriciOzellikleri = {
  etiket: string;
  enAz: number;
  enCok: number;
  adim: number;
  deger: readonly [number, number];
  onValueChange: (deger: [number, number]) => void;
  degerBicimle: (deger: number) => string;
};

const tutamakStilleri =
  'block h-5 w-2.5 rounded-xs border border-cizgi-belirgin bg-murekkep transition-colors hover:bg-surum';

export function AralikKaydirici({
  etiket,
  enAz,
  enCok,
  adim,
  deger,
  onValueChange,
  degerBicimle,
}: AralikKaydiriciOzellikleri) {
  const [dusuk, yuksek] = deger;
  return (
    <div className="grid gap-2">
      <Slider.Root
        min={enAz}
        max={enCok}
        step={adim}
        value={[dusuk, yuksek]}
        onValueChange={([sonrakiDusuk = enAz, sonrakiYuksek = enCok]) =>
          onValueChange([sonrakiDusuk, sonrakiYuksek])
        }
        className="relative flex h-6 w-full touch-none items-center"
      >
        <Slider.Track className="relative h-1 grow bg-cizgi">
          <Slider.Range className="absolute h-full bg-surum-metin" />
        </Slider.Track>
        <Slider.Thumb className={tutamakStilleri} aria-label={`${etiket}: alt sınır`} />
        <Slider.Thumb className={tutamakStilleri} aria-label={`${etiket}: üst sınır`} />
      </Slider.Root>
      <div className="gosterge flex justify-between text-xs text-murekkep-soluk">
        <span>{degerBicimle(dusuk)}</span>
        <span>{degerBicimle(yuksek)}</span>
      </div>
    </div>
  );
}
