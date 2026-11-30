import { PreferenceFields } from '@/features/preferences/PreferenceFields';
import { useSettings } from '@/features/preferences/settingsStore';
import { PageHeader } from '@perf-lab/ui';

export default function SettingsPage() {
  const settings = useSettings((state) => state.settings);
  const change = useSettings((state) => state.change);
  return (
    <>
      <PageHeader title="Ayarlar" summary="Tercihler bu tarayıcıda saklanır" />
      <PreferenceFields settings={settings} onChange={change} />
    </>
  );
}
