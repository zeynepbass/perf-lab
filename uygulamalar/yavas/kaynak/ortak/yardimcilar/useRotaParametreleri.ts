import { useParams } from 'react-router';
import type { ZodType } from 'zod';

export function useRotaParametreleri<Cikti>(sema: ZodType<Cikti>): Cikti | null {
  const sonuc = sema.safeParse(useParams());
  return sonuc.success ? sonuc.data : null;
}
