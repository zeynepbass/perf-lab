import { createAppConfig } from '@perf-lab/config/vite';
import { defineConfig } from 'vite';

export default defineConfig(createAppConfig({ variant: 'naive', appUrl: import.meta.url }));
