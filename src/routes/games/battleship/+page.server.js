import { redirect, fail } from '@sveltejs/kit';
import { api, loadApi, formError } from '$lib/server/api.js';

export async function load({ cookies }) {
  return { lobby: await loadApi('/games', cookies) };
}

export const actions = {
  create: async ({ cookies }) => {
    let data;
    try {
      data = await api('/games', { method: 'POST', token: cookies.get('session') });
    } catch (err) {
      return formError(err);
    }
    redirect(303, '/games/battleship/' + data.game.id);
  },
  join: async ({ request, cookies }) => {
    const id = (await request.formData()).get('id');
    if (typeof id !== 'string' || !/^[a-f\d]{24}$/i.test(id))
      return fail(400, { message: 'Invalid game ID.' });
    try {
      await api('/games/' + id + '/players', { method: 'POST', token: cookies.get('session') });
    } catch (err) {
      return formError(err);
    }
    redirect(303, '/games/battleship/' + id);
  }
};
