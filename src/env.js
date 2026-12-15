import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
  GITHUB_CLIENT_ID: { schema: (input) => input },
  GITHUB_REDIRECT_URI: { schema: (input) => input },
  PUBLIC_SOCKET_URL: { public: true, schema: (input) => input },
  API_URL: { schema: (input) => input }
});
