import { Panel, SegmentedControl, type Settings } from '@perf-lab/ui';

type PreferenceFieldsProps = {
  settings: Settings;
  onChange: (settings: Settings) => void;
};

export function PreferenceFields({ settings, onChange }: PreferenceFieldsProps) {
  return (
    <div className="grid max-w-2xl gap-4">
      <Panel title="Tema">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-ink-muted">Seçim iki sürüm arasında paylaşılır.</p>
          <SegmentedControl
            label="Tema"
            value={settings.theme}
            options={[
              { value: 'dark', label: 'Koyu' },
              { value: 'light', label: 'Açık' },
            ]}
            onValueChange={(theme) => onChange({ ...settings, theme })}
          />
        </div>
      </Panel>
      <Panel title="Yoğunluk">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-ink-muted">Tablo satırı ve kart iç boşluklarını ayarlar.</p>
          <SegmentedControl
            label="Yoğunluk"
            value={settings.density}
            options={[
              { value: 'comfortable', label: 'Rahat' },
              { value: 'compact', label: 'Sıkı' },
            ]}
            onValueChange={(density) => onChange({ ...settings, density })}
          />
        </div>
      </Panel>
    </div>
  );
}
