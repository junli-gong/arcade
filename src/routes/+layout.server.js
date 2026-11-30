export function load({ locals }) {
  return { user: locals.user, authUnavailable: Boolean(locals.authUnavailable) };
}
