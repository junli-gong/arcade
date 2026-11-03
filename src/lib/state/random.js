// Park–Miller's minimal standard generator (1988); state is explicit for saved games.
const MODULUS = 2147483647;

export function normalizeSeed(seed) {
  if (!Number.isSafeInteger(seed) || seed < 0 || seed > 2147483646) {
    throw new RangeError('Use a whole number from 0 to 2147483646.');
  }
  return seed === 0 ? 1 : seed;
}

export function nextRandom(state) {
  const next = (state * 16807) % MODULUS;
  return { state: next, value: (next - 1) / (MODULUS - 1) };
}
