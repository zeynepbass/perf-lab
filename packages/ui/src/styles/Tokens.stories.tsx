import type { Meta, StoryObj } from '@storybook/react-vite';

const colorGroups = {
  Yüzeyler: ['canvas', 'surface', 'raised', 'sunken', 'line', 'line-strong'],
  Metin: ['ink', 'ink-muted', 'ink-subtle'],
  Optimized: ['signal', 'signal-ink', 'signal-text', 'signal-mark'],
  Naive: ['heat', 'heat-ink', 'heat-text', 'heat-mark'],
  'Aktif sürüm': ['variant', 'variant-ink', 'variant-text', 'variant-mark'],
  Durum: ['danger', 'danger-text', 'ok-text'],
};

const spacing = ['space-1', 'space-2', 'space-3', 'space-4', 'space-6', 'space-8'];

function ColorTokens() {
  return (
    <div className="grid gap-6">
      {Object.entries(colorGroups).map(([group, tokens]) => (
        <section key={group}>
          <h2 className="mb-2 font-semibold">{group}</h2>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {tokens.map((token) => (
              <li key={token} className="border border-line bg-surface">
                <div className="h-14" style={{ background: `var(--${token})` }} />
                <p className="readout p-2 text-xs">--{token}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function SpacingTokens() {
  return (
    <ul className="grid gap-2">
      {spacing.map((token) => (
        <li key={token} className="flex items-center gap-4">
          <span className="readout w-32 text-sm">--{token}</span>
          <span className="h-4 bg-variant" style={{ width: `var(--${token})` }} />
        </li>
      ))}
    </ul>
  );
}

function TypographyTokens() {
  return (
    <div className="grid gap-4">
      <p className="text-3xl font-semibold tracking-tight">Geist 600 arayüz başlığı</p>
      <p>Geist 400 gövde metni: ğ ü ş ı ö ç</p>
      <p className="readout text-2xl">JetBrains Mono 0123456789</p>
      <p className="caption">caption: ölçüm etiketi</p>
    </div>
  );
}

const meta = { title: 'Tasarım token’ları' } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const Renkler: Story = { render: ColorTokens };
export const Boşluk: Story = { render: SpacingTokens };
export const Tipografi: Story = { render: TypographyTokens };
