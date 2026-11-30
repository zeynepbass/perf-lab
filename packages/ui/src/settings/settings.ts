export const themes = ['dark', 'light'] as const;
export const densities = ['comfortable', 'compact'] as const;

export type Theme = (typeof themes)[number];
export type Density = (typeof densities)[number];
export type Settings = { theme: Theme; density: Density };

const STORAGE_KEY = 'perf-lab:settings';

export const defaultSettings: Settings = { theme: 'dark', density: 'comfortable' };

function isOneOf<Value extends string>(values: readonly Value[], value: unknown): value is Value {
  return values.some((candidate) => candidate === value);
}

export function readSettings(): Settings {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    if (typeof stored !== 'object' || stored === null) return defaultSettings;
    const { theme, density }: { theme?: unknown; density?: unknown } = stored;
    return {
      theme: isOneOf(themes, theme) ? theme : defaultSettings.theme,
      density: isOneOf(densities, density) ? density : defaultSettings.density,
    };
  } catch {
    return defaultSettings;
  }
}

export function applySettings({ theme, density }: Settings) {
  Object.assign(document.documentElement.dataset, { theme, density });
}

export function storeSettings(settings: Settings) {
  applySettings(settings);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    return;
  }
}
