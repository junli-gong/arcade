import { error, redirect } from '@sveltejs/kit';
import { api, loadApi, formError } from '$lib/server/api.js';

function gamePath(id) {
  if (!/^[a-f\d]{24}$/i.test(id)) error(400, 'Invalid room ID.');
  return '/dice-games/' + id;
}

export async function load({ params, cookies }) {
  return await loadApi(gamePath(params.id), cookies);
}

export const actions = {
  join: async ({ params, cookies }) => {
    try {
      await api(gamePath(params.id) + '/players', {
        method: 'POST',
        token: cookies.get('session')
      });
    } catch (error) {
      return formError(error);
    }
    redirect(303, '/games/liars-dice/' + params.id);
  }
};
