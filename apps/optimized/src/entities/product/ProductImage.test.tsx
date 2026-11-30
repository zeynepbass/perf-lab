import { render, screen } from '@testing-library/react';
import { heroImageSizes, ProductImage } from './ProductImage';

describe('ProductImage', () => {
  it('reserves space and loads lazily by default', () => {
    render(<ProductImage category="laser" alt="Lazer" sizes={heroImageSizes} />);
    const image = screen.getByRole('img', { name: 'Lazer' });
    expect(image).toHaveAttribute('width', '1600');
    expect(image).toHaveAttribute('loading', 'lazy');
  });

  it('prefers avif and raises priority for hero images', () => {
    const { container } = render(
      <ProductImage category="laser" alt="Lazer" sizes={heroImageSizes} priority />,
    );
    expect(container.querySelector('source')).toHaveAttribute('type', 'image/avif');
    expect(container.querySelector('source')?.srcset).toContain('laser-1280.avif 1280w');
    expect(screen.getByRole('img')).toHaveAttribute('loading', 'eager');
  });
});
