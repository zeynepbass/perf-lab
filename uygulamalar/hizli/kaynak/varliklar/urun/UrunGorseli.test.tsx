import { render, screen } from '@testing-library/react';
import { anaGorselBoyutlari, UrunGorseli } from './UrunGorseli';

describe('UrunGorseli', () => {
  it('yer ayırır ve varsayılan olarak geç yükler', () => {
    render(<UrunGorseli kategori="lazer" alt="Lazer" olculer={anaGorselBoyutlari} />);
    const gorsel = screen.getByRole('img', { name: 'Lazer' });
    expect(gorsel).toHaveAttribute('width', '1600');
    expect(gorsel).toHaveAttribute('loading', 'lazy');
  });

  it('avif tercih eder ve ana görselin önceliğini yükseltir', () => {
    const { container: kap } = render(
      <UrunGorseli kategori="lazer" alt="Lazer" olculer={anaGorselBoyutlari} oncelik />,
    );
    expect(kap.querySelector('source')).toHaveAttribute('type', 'image/avif');
    expect(kap.querySelector('source')?.srcset).toContain('lazer-1280.avif 1280w');
    expect(screen.getByRole('img')).toHaveAttribute('loading', 'eager');
  });
});
