import { redirect } from '@sveltejs/kit';
import { api, formError } from '#lib/server/api.js';
import { GITHUB_CLIENT_ID, GITHUB_REDIRECT_URI } from '$app/env/private';
import { loginTarget } from '#lib/server/login-target.js';

export function load({ locals, url }) {
  const next = loginTarget(url.searchParams.get('next'));
  if (locals.user) redirect(303, next);
  return {
    registered: url.searchParams.get('registered') === '1',
    githubEnabled: Boolean(GITHUB_CLIENT_ID && GITHUB_REDIRECT_URI),
    next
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
    redirect(303, loginTarget(url.searchParams.get('next')));
  }
};
