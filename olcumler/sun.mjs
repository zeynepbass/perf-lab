import { sunucuyuBaslat } from './sunucu.mjs';

const { koken } = await sunucuyuBaslat(Number(process.env.PORT ?? 4173));
process.stdout.write(`${koken}/\n`);
