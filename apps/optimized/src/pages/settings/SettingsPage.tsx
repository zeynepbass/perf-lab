import { PreferenceFields } from '@/features/preferences/PreferenceFields';
import { useAppState } from '@/shared/lib/appState';
import { PageHeader } from '@perf-lab/ui';

export default function SettingsPage() {
  const { settings, changeSettings } = useAppState();
  return (
    <>
      <PageHeader title="Ayarlar" summary="Tercihler bu tarayıcıda saklanır" />
      <PreferenceFields settings={settings} onChange={changeSettings} />
    </>
  );
}
