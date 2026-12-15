import { redirect } from '@sveltejs/kit';
import { api, formError } from '$lib/server/api.js';
import { env } from '$env/dynamic/private';

export function load({ locals, url }) {
  if (locals.user) redirect(303, '/games/battleship');
  return {
    registered: url.searchParams.get('registered') === '1',
    githubEnabled: Boolean(env.GITHUB_CLIENT_ID && env.GITHUB_REDIRECT_URI)
  };
}

export const actions = {
  default: async ({ request, cookies, url }) => {
    const data = await request.formData();
    const email = String(data.get('email') ?? '');
    try {
      const { token } = await api('/auth/login', {
        method: 'POST',
        body: { email, password: String(data.get('password') ?? '') }
      });
      cookies.set('session', token, {
        path: '/',
        httpOnly: true,
        sameSite: 'lax',
        secure: url.protocol === 'https:',
        maxAge: 30 * 24 * 60 * 60
      });
    } catch (err) {
      return formError(err, { email });
    }
    redirect(303, '/games/battleship');
  }
};
