import { env } from '$env/dynamic/private';
import { error, fail } from '@sveltejs/kit';

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export async function api(path, { token, method = 'GET', body } = {}) {
  if (!env.API_URL) throw new ApiError(503, 'Battleship is temporarily unavailable.');
  const headers = { accept: 'application/json' };
  if (token) headers.authorization = 'Bearer ' + token;
  if (body !== undefined) headers['content-type'] = 'application/json';
  let response, data;
  try {
    response = await fetch(new URL('/api' + path, env.API_URL), {
      method,
      headers,
      body: JSON.stringify(body),
      redirect: 'error',
      signal: AbortSignal.timeout(55000)
    });
    data = await response.json();
  } catch {
    throw new ApiError(503, 'The game server is unavailable. Please try again.');
  }
  if (!response.ok) throw new ApiError(response.status, data.error || 'The request failed.');
  return data;
}

export async function loadApi(path, cookies) {
  try {
    return await api(path, { token: cookies.get('session') });
  } catch (err) {
    if (err instanceof ApiError) error(err.status, err.message);
    throw err;
  }
}

export function formError(err, fields = {}) {
  if (err instanceof ApiError) return fail(err.status, { message: err.message, ...fields });
  throw err;
}
