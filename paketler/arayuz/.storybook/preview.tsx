import type { Decorator, Preview } from '@storybook/react-vite';
import { useEffect } from 'react';
import '../kaynak/stiller/index.css';

const CihazCercevesi: Decorator = (Hikaye, { globals: genelDegerler }) => {
  const { tema, surum, yogunluk } = genelDegerler;

  useEffect(() => {
    Object.assign(document.documentElement.dataset, { tema, surum, yogunluk });
  }, [tema, surum, yogunluk]);

  return (
    <div className="p-4">
      <Hikaye />
    </div>
  );
};

function aracCubugu(baslik: string, maddeler: string[]) {
  return { description: baslik, toolbar: { title: baslik, items: maddeler, dynamicTitle: true } };
}

const onizleme: Preview = {
  decorators: [CihazCercevesi],
  globalTypes: {
    tema: aracCubugu('Tema', ['koyu', 'acik']),
    surum: aracCubugu('Sürüm', ['hizli', 'yavas']),
    yogunluk: aracCubugu('Yoğunluk', ['rahat', 'sikisik']),
  },
  initialGlobals: { tema: 'koyu', surum: 'hizli', yogunluk: 'rahat' },
  tags: ['autodocs'],
};

export default onizleme;
