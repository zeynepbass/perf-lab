import type { ZodType } from 'zod';

export async function fetchJson<Output>(path: string, schema: ZodType<Output>): Promise<Output> {
  const response = await fetch(`${import.meta.env.BASE_URL}${path}`);
  if (!response.ok) throw new Error(`${path} isteği ${response.status} döndü`);
  return schema.parse(await response.json());
}
