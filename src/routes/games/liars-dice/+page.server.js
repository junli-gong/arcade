import { redirect } from '@sveltejs/kit';
import { api, loadApi, formError } from '#lib/server/api.js';

export async function load({ cookies }) {
  return { lobby: await loadApi('/dice-games', cookies) };
}

export const actions = {
  create: async ({ cookies }) => {
    let result;
    try {
      result = await api('/dice-games', { method: 'POST', token: cookies.get('session') });
    } catch (error) {
      return formError(error);
    }
    redirect(303, '/games/liars-dice/' + result.game.id);
  }
};
