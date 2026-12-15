import { env as publicEnv } from '$env/dynamic/public';
import { error, json } from '@sveltejs/kit';
import { api, ApiError } from '$lib/server/api.js';

export async function POST({ params, cookies }) {
  if (!/^[a-f\d]{24}$/i.test(params.id)) error(400, 'Invalid room ID.');
  if (!publicEnv.PUBLIC_SOCKET_URL) error(503, 'Live rooms are unavailable.');
  const token = cookies.get('session');
  if (!token) error(401, 'Log in to join the room.');
  try {
    const result = await api('/auth/tickets', { method: 'POST', token });
    return json(
      { ticket: result.ticket, socketUrl: publicEnv.PUBLIC_SOCKET_URL },
      {
        status: 201,
        headers: { 'cache-control': 'private, no-store' }
      }
    );
  } catch (err) {
    if (err instanceof ApiError) error(err.status, err.message);
    throw err;
  }
}
