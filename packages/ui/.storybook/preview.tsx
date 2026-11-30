import type { Decorator, Preview } from '@storybook/react-vite';
import { useEffect } from 'react';
import '../src/styles/index.css';

const InstrumentFrame: Decorator = (Story, { globals }) => {
  const { theme, variant, density } = globals;

  useEffect(() => {
    Object.assign(document.documentElement.dataset, { theme, variant, density });
  }, [theme, variant, density]);

  return (
    <div className="p-4">
      <Story />
    </div>
  );
};

function toolbar(title: string, items: string[]) {
  return { description: title, toolbar: { title, items, dynamicTitle: true } };
}

const preview: Preview = {
  decorators: [InstrumentFrame],
  globalTypes: {
    theme: toolbar('Tema', ['dark', 'light']),
    variant: toolbar('Sürüm', ['optimized', 'naive']),
    density: toolbar('Yoğunluk', ['comfortable', 'compact']),
  },
  initialGlobals: { theme: 'dark', variant: 'optimized', density: 'comfortable' },
  tags: ['autodocs'],
};

export default preview;
