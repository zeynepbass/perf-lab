import { readSettings, storeSettings, type Settings } from '@perf-lab/ui';
import { create } from 'zustand';

type SettingsState = {
  settings: Settings;
  change: (settings: Settings) => void;
};

export const useSettings = create<SettingsState>()((set) => ({
  settings: readSettings(),
  change: (settings) => {
    storeSettings(settings);
    set({ settings });
  },
}));
