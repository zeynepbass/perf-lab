import type { Meta, StoryObj } from '@storybook/react-vite';

const renkGruplari = {
  Yüzeyler: ['zemin', 'yuzey', 'yukselti', 'cukur', 'cizgi', 'cizgi-belirgin'],
  Metin: ['murekkep', 'murekkep-soluk', 'murekkep-silik'],
  Hızlı: ['sinyal', 'sinyal-murekkep', 'sinyal-metin', 'sinyal-isaret'],
  Yavaş: ['isi', 'isi-murekkep', 'isi-metin', 'isi-isaret'],
  'Aktif sürüm': ['surum', 'surum-murekkep', 'surum-metin', 'surum-isaret'],
  Durum: ['tehlike', 'tehlike-metin', 'olumlu-metin'],
};

const araliklama = ['bosluk-1', 'bosluk-2', 'bosluk-3', 'bosluk-4', 'bosluk-6', 'bosluk-8'];

function RenkDegiskenleri() {
  return (
    <div className="grid gap-6">
      {Object.entries(renkGruplari).map(([grup, degiskenler]) => (
        <section key={grup}>
          <h2 className="mb-2 font-semibold">{grup}</h2>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {degiskenler.map((degisken) => (
              <li key={degisken} className="border border-cizgi bg-yuzey">
                <div className="h-14" style={{ background: `var(--${degisken})` }} />
                <p className="gosterge p-2 text-xs">--{degisken}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function BoslukDegiskenleri() {
  return (
    <ul className="grid gap-2">
      {araliklama.map((degisken) => (
        <li key={degisken} className="flex items-center gap-4">
          <span className="gosterge w-32 text-sm">--{degisken}</span>
          <span className="h-4 bg-surum" style={{ width: `var(--${degisken})` }} />
        </li>
      ))}
    </ul>
  );
}

function TipografiDegiskenleri() {
  return (
    <div className="grid gap-4">
      <p className="text-3xl font-semibold tracking-tight">Geist 600 arayüz başlığı</p>
      <p>Geist 400 gövde metni: ğ ü ş ı ö ç</p>
      <p className="gosterge text-2xl">JetBrains Mono 0123456789</p>
      <p className="altyazi">caption: ölçüm etiketi</p>
    </div>
  );
}

const meta = { title: 'Tasarım token’ları' } satisfies Meta;
export default meta;

type Hikaye = StoryObj<typeof meta>;

export const Renkler: Hikaye = { render: RenkDegiskenleri };
export const Boşluk: Hikaye = { render: BoslukDegiskenleri };
export const Tipografi: Hikaye = { render: TipografiDegiskenleri };
