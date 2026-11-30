import { error, fail, redirect } from '@sveltejs/kit';
import { api, loadApi, formError } from '$lib/server/api.js';

function gamePath(id) {
  if (!/^[a-f\d]{24}$/i.test(id)) error(400, 'Invalid game ID.');
  return '/games/' + id;
}

export async function load({ params, cookies }) {
  return await loadApi(gamePath(params.id), cookies);
}

export const actions = {
  shoot: async ({ request, params, cookies }) => {
    const cell = (await request.formData()).get('cell');
    if (typeof cell !== 'string' || !/^[0-9],[0-9]$/.test(cell))
      return fail(400, { message: 'Choose a square from A1 to J10.' });
    const [x, y] = cell.split(',').map(Number);
    try {
      await api(gamePath(params.id) + '/shots', {
        method: 'POST',
        token: cookies.get('session'),
        body: { x, y }
      });
    } catch (err) {
      return formError(err);
    }
    redirect(303, '/games/battleship/' + params.id);
  },
  join: async ({ cookies, params }) => {
    try {
      await api(gamePath(params.id) + '/players', {
        method: 'POST',
        token: cookies.get('session')
      });
    } catch (err) {
      return formError(err);
    }
    redirect(303, '/games/battleship/' + params.id);
  }
};
