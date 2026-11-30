import { api, ApiError } from '$lib/server/api.js';

export async function handle({ event, resolve }) {
  event.locals.user = null;
  const token = event.cookies.get('session');
  if (token) {
    try {
      event.locals.user = (await api('/auth/me', { token })).user;
    } catch (err) {
      if (!(err instanceof ApiError)) throw err;
      if (err.status === 401) event.cookies.delete('session', { path: '/' });
      else event.locals.authUnavailable = true;
    }
  }
  const response = await resolve(event);
  response.headers.set('cache-control', 'private, no-store');
  return response;
}
