import { startServer } from './server.mjs';

const { origin } = await startServer(Number(process.env.PORT ?? 4173));
process.stdout.write(`${origin}/\n`);
