import { loadApi } from '$lib/server/api.js';

export async function load({ cookies }) {
  return await loadApi('/high-scores', cookies);
}
