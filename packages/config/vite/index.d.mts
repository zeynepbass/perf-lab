import type { BuildOptions, PluginOption, UserConfigFnObject } from 'vite';

export type AppVariant = 'naive' | 'optimized';

export function createAppConfig(options: {
  variant: AppVariant;
  appUrl: string;
  build?: BuildOptions;
  plugins?: PluginOption[];
}): UserConfigFnObject;
