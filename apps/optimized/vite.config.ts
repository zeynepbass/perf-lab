import { createAppConfig } from '@perf-lab/config/vite';
import { defineConfig } from 'vite';

export default defineConfig(createAppConfig({ variant: 'optimized', appUrl: import.meta.url }));
