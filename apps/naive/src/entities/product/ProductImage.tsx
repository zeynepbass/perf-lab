import type { CategoryId } from '@perf-lab/data';

type ProductImageProps = { category: CategoryId; alt: string };

export function ProductImage({ category, alt }: ProductImageProps) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/full/${category}.jpg`}
      alt={alt}
      className="w-full"
    />
  );
}
