import { GITHUB_REDIRECT_URI } from '$app/env/private';
import { timingSafeEqual } from 'node:crypto';
import { error, redirect } from '@sveltejs/kit';
import { api, ApiError } from '#lib/server/api.js';
import { loginTarget } from '#lib/server/login-target.js';

export async function GET({ cookies, url }) {
  const stored = cookies.get('github_oauth_state');
  const next = loginTarget(cookies.get('github_oauth_next'), '/games/liars-dice');
  cookies.delete('github_oauth_state', { path: '/login/github' });
  cookies.delete('github_oauth_next', { path: '/login/github' });
  const returned = url.searchParams.get('state');
  const code = url.searchParams.get('code');
  const expected = stored && Buffer.from(stored);
  const received = returned && Buffer.from(returned);

  if (
    !expected ||
    !received ||
    expected.length !== received.length ||
    !timingSafeEqual(expected, received) ||
    !code ||
    !GITHUB_REDIRECT_URI
  ) {
    error(400, 'Invalid GitHub login state. Start again from the login page.');
  }
  let token;
  try {
    ({ token } = await api('/auth/github', {
      method: 'POST',
      body: { code, redirectUri: GITHUB_REDIRECT_URI }
    }));
  } catch (err) {
    if (err instanceof ApiError) error(err.status, err.message);
    throw err;
  }
  cookies.set('session', token, {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    secure: url.protocol === 'https:',
    maxAge: 30 * 24 * 60 * 60
  });
  redirect(303, next);
}
