import { defineConfig, loadEnv } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
	// Load .env variables for the current mode (development/production/etc.)
	const env = loadEnv(mode, process.cwd(), '');

	return {
		plugins: [tailwindcss(), sveltekit()],
		define: {
			// Inject individual env variables explicitly for SSR compatibility
			'process.env.PUBLIC_FIREBASE_API_KEY': JSON.stringify(env.PUBLIC_FIREBASE_API_KEY),
			'process.env.PUBLIC_FIREBASE_AUTH_DOMAIN': JSON.stringify(env.PUBLIC_FIREBASE_AUTH_DOMAIN),
			'process.env.PUBLIC_FIREBASE_PROJECT_ID': JSON.stringify(env.PUBLIC_FIREBASE_PROJECT_ID),
			'process.env.PUBLIC_FIREBASE_STORAGE_BUCKET': JSON.stringify(
				env.PUBLIC_FIREBASE_STORAGE_BUCKET
			),
			'process.env.PUBLIC_FIREBASE_MESSAGING_SENDER_ID': JSON.stringify(
				env.PUBLIC_FIREBASE_MESSAGING_SENDER_ID
			),
			'process.env.PUBLIC_FIREBASE_APP_ID': JSON.stringify(env.PUBLIC_FIREBASE_APP_ID),
			'process.env.PUBLIC_FIREBASE_MEASUREMENT_ID': JSON.stringify(
				env.PUBLIC_FIREBASE_MEASUREMENT_ID
			)
		},
		test: {
			projects: [
				{
					extends: './vite.config.ts',
					test: {
						name: 'client',
						environment: 'browser',
						browser: {
							enabled: true,
							provider: 'playwright',
							instances: [{ browser: 'chromium' }]
						},
						include: ['src/**/*.svelte.{test,spec}.{js,ts}'],
						exclude: ['src/lib/server/**'],
						setupFiles: ['./vitest-setup-client.ts']
					}
				},
				{
					extends: './vite.config.ts',
					test: {
						name: 'server',
						environment: 'node',
						include: ['src/**/*.{test,spec}.{js,ts}'],
						exclude: ['src/**/*.svelte.{test,spec}.{js,ts}']
					}
				}
			]
		}
	};
});
