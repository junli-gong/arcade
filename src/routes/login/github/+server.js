import { GITHUB_CLIENT_ID, GITHUB_REDIRECT_URI } from '$app/env/private';
import { randomBytes } from 'node:crypto';
import { error, redirect } from '@sveltejs/kit';
import { loginTarget } from '#lib/server/login-target.js';

export function GET({ cookies, url }) {
  if (!GITHUB_CLIENT_ID || !GITHUB_REDIRECT_URI) {
    error(503, 'GitHub login is unavailable.');
  }
  const state = randomBytes(32).toString('base64url');
  cookies.set('github_oauth_state', state, {
    path: '/login/github',
    httpOnly: true,
    sameSite: 'lax',
    secure: url.protocol === 'https:',
    maxAge: 600
  });
  cookies.set('github_oauth_next', loginTarget(url.searchParams.get('next'), '/games/liars-dice'), {
    path: '/login/github',
    httpOnly: true,
    sameSite: 'lax',
    secure: url.protocol === 'https:',
    maxAge: 600
  });
  const authorize = new URL('https://github.com/login/oauth/authorize');
  authorize.searchParams.set('client_id', GITHUB_CLIENT_ID);
  authorize.searchParams.set('redirect_uri', GITHUB_REDIRECT_URI);
  authorize.searchParams.set('scope', 'read:user user:email');
  authorize.searchParams.set('state', state);
  redirect(302, authorize.href, { external: ['https://github.com'] });
}
