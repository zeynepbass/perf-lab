import { useParams } from 'react-router';
import type { ZodType } from 'zod';

export function useRouteParams<Output>(schema: ZodType<Output>): Output | null {
  const result = schema.safeParse(useParams());
  return result.success ? result.data : null;
}
