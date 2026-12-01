import type { ZodType } from 'zod';

export async function jsonGetir<Cikti>(yol: string, sema: ZodType<Cikti>): Promise<Cikti> {
  const yanit = await fetch(`${import.meta.env.BASE_URL}${yol}`);
  if (!yanit.ok) throw new Error(`${yol} isteği ${yanit.status} döndü`);
  return sema.parse(await yanit.json());
}
