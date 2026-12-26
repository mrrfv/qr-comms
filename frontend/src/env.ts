import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_WS_BASE_URL: {
		public: true,
		static: true,
		description: 'Base URL of the WebSocket relay, e.g. ws://127.0.0.1:3000/ws'
	}
});
