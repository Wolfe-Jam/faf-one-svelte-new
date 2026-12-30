import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
	resolve: { alias: { '#lib': at('./src/lib'), '$app/env/private': at('./src/routes/api/env.stub.ts'), 'cloudflare:workers': at('./src/routes/api/workers.stub.ts') } },
	test: { environment: 'node', include: ['src/routes/api/**/*.test.ts'] }
});
