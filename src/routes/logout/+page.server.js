import { redirect } from '@sveltejs/kit';
import { api, ApiError, formError } from '$lib/server/api.js';

export const actions = {
  default: async ({ cookies }) => {
    const token = cookies.get('session');
    if (token) {
      try {
        await api('/auth/logout', { method: 'POST', token });
      } catch (err) {
        if (!(err instanceof ApiError && err.status === 401)) return formError(err);
      }
    }
    cookies.delete('session', { path: '/' });
    redirect(303, '/');
  }
};
