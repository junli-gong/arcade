import { redirect } from '@sveltejs/kit';
import { api, formError } from '#lib/server/api.js';
import { loginTarget } from '#lib/server/login-target.js';

export function load({ locals, url }) {
  const next = loginTarget(url.searchParams.get('next'));
  if (locals.user) redirect(303, next);
  return { next };
}

export const actions = {
  default: async ({ request, url }) => {
    const data = await request.formData();
    const email = String(data.get('email') ?? ''),
      username = String(data.get('username') ?? '');
    try {
      await api('/auth/signup', {
        method: 'POST',
        body: { email, username, password: String(data.get('password') ?? '') }
      });
    } catch (err) {
      return formError(err, { email, username });
    }
    redirect(
      303,
      '/login?registered=1&next=' + encodeURIComponent(loginTarget(url.searchParams.get('next')))
    );
  }
};
