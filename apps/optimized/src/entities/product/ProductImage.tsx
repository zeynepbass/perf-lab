import type { CategoryId } from '@perf-lab/data';

const WIDTHS = [320, 640, 960, 1280] as const;
const FALLBACK_WIDTH = 640;

export const cardImageSizes = '(min-width: 1280px) 240px, (min-width: 768px) 33vw, 50vw';
export const heroImageSizes = '(min-width: 1024px) 55vw, 100vw';

type ProductImageProps = {
  category: CategoryId;
  alt: string;
  sizes: string;
  priority?: boolean;
};

function imageUrl(category: CategoryId, width: number, format: 'avif' | 'webp') {
  return `${import.meta.env.BASE_URL}images/responsive/${category}-${width}.${format}`;
}

function sourceSet(category: CategoryId, format: 'avif' | 'webp') {
  return WIDTHS.map((width) => `${imageUrl(category, width, format)} ${width}w`).join(', ');
}

export function ProductImage({ category, alt, sizes, priority = false }: ProductImageProps) {
  return (
    <picture>
      <source type="image/avif" srcSet={sourceSet(category, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={sourceSet(category, 'webp')} sizes={sizes} />
      <img
        src={imageUrl(category, FALLBACK_WIDTH, 'webp')}
        alt={alt}
        width={1600}
        height={1200}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className="aspect-4/3 h-auto w-full bg-raised object-cover"
      />
    </picture>
  );
}
