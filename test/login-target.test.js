import { describe, expect, it } from 'vitest';
import { loginTarget } from '../src/lib/server/login-target.js';

describe('post-login destination', () => {
  it('returns only known game routes', () => {
    const room = '/games/liars-dice/0123456789abcdef01234567';
    expect(loginTarget('/games/liars-dice')).toBe('/games/liars-dice');
    expect(loginTarget(room)).toBe(room);
    expect(loginTarget('/games/battleship')).toBe('/games/battleship');
  });

  it('refuses external and malformed redirects', () => {
    for (const value of [
      'https://attacker.example',
      '//attacker.example',
      '/games/liars-dice/../../logout',
      '/games/liars-dice?next=//attacker.example'
    ]) {
      expect(loginTarget(value)).toBe('/games/battleship');
    }
  });
});
