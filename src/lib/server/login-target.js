export function loginTarget(value, fallback = '/games/battleship') {
  if (
    typeof value === 'string' &&
    /^\/games\/(?:liars-dice|battleship)(?:\/[0-9a-f]{24})?$/i.test(value)
  ) {
    return value;
  }
  return fallback;
}
