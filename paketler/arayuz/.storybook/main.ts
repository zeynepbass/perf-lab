import tailwindcss from '@tailwindcss/vite';
import type { StorybookConfig } from '@storybook/react-vite';

const yapilandirma: StorybookConfig = {
  stories: ['../kaynak/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: '@storybook/react-vite',
  core: { disableTelemetry: true },
  viteFinal: (viteYapilandirmasi) => ({
    ...viteYapilandirmasi,
    plugins: [...(viteYapilandirmasi.plugins ?? []), tailwindcss()],
  }),
};

export default yapilandirma;
