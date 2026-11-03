import { describe, expect, it, vi } from 'vitest';
import { Game2048 } from '../src/lib/state/game2048.svelte.js';
import { nextRandom, normalizeSeed } from '../src/lib/state/random.js';

const STORAGE_KEY = 'junlis-arcade:2048:v1';
const directions = ['up', 'left', 'down', 'right'];
const snapshot = (game) =>
  JSON.parse(
    JSON.stringify({
      board: game.board,
      score: game.score,
      best: game.best,
      moves: game.moves,
      seed: game.seed,
      randomState: game.randomState,
      winAcknowledged: game.winAcknowledged
    })
  );
const values = (game) => game.board.map((row) => row.map((tile) => tile?.value ?? 0));
const occupied = (game) => game.board.flat().filter(Boolean);

function board(rows = [[2, 4, 8, 16]]) {
  let id = 0;
  return Array.from({ length: 4 }, (_, r) =>
    Array.from({ length: 4 }, (_, c) => {
      const value = rows[r]?.[c] ?? 0;
      return value === 0 ? null : { id: ++id, value, merged: false };
    })
  );
}

function saved(overrides = {}) {
  return {
    version: 1,
    board: board(),
    score: 0,
    best: 0,
    moves: 0,
    seed: '42',
    randomState: 42,
    winAcknowledged: false,
    ...overrides
  };
}

function fakeStorage(initial = null) {
  const items = new Map(initial === null ? [] : [[STORAGE_KEY, initial]]);
  return {
    getItem: vi.fn((key) => items.get(key) ?? null),
    setItem: vi.fn((key, value) => items.set(key, value)),
    removeItem: vi.fn((key) => items.delete(key))
  };
}

function fixture(overrides = {}) {
  const storage = fakeStorage(JSON.stringify(saved(overrides)));
  const game = new Game2048();
  game.initialize(storage);
  return { game, storage };
}

describe('2048 state and actions, without a DOM', () => {
  it('starts paused before initialization and creates exactly two tiles on first use', () => {
    const game = new Game2048();
    expect(game.ready).toBe(false);
    expect(game.blocked).toBe(true);
    expect(game.play('left')).toBe(false);
    const storage = fakeStorage();
    game.initialize(storage);
    expect(game.ready).toBe(true);
    expect(game.score).toBe(0);
    expect(game.moves).toBe(0);
    expect(occupied(game)).toHaveLength(2);
    expect(occupied(game).every((tile) => [2, 4].includes(tile.value))).toBe(true);
    expect(storage.setItem).toHaveBeenCalledTimes(1);
    expect(game.announcement).toContain('New game. Score 0.');
  });

  it('initializes only once instead of replacing a game during route changes', () => {
    const { game, storage } = fixture();
    game.play('down');
    const before = snapshot(game);
    const otherStorage = fakeStorage();
    game.initialize(otherStorage);
    expect(snapshot(game)).toEqual(before);
    expect(game.storage).toBe(storage);
    expect(otherStorage.getItem).not.toHaveBeenCalled();
  });

  it('a no-op never spawns, draws seeded randomness, changes score, increments moves, or saves', () => {
    const { game, storage } = fixture({ score: 8, best: 16, moves: 4 });
    const before = snapshot(game);
    const random = vi.spyOn(game, 'random');
    expect(game.blocked).toBe(false);
    expect(game.play('left')).toBe(false);
    expect(snapshot(game)).toEqual(before);
    expect(random).not.toHaveBeenCalled();
    expect(storage.setItem).not.toHaveBeenCalled();
  });

  it('counts all merge products once, records the best, then clears transient merge markers by spawning', () => {
    const { game, storage } = fixture({
      board: board([[2, 2, 2, 2]]),
      score: 12,
      best: 16,
      moves: 3
    });
    const random = vi.spyOn(game, 'random');
    expect(game.play('left')).toBe(true);
    expect(game.score).toBe(20);
    expect(game.best).toBe(20);
    expect(game.lastGain).toBe(8);
    expect(game.moves).toBe(4);
    expect(occupied(game)).toHaveLength(3);
    expect(occupied(game).filter((tile) => tile.value === 4)).toHaveLength(2);
    expect(occupied(game).every((tile) => tile.merged === false)).toBe(true);
    expect(new Set(occupied(game).map((tile) => tile.id)).size).toBe(3);
    expect(random).toHaveBeenCalledTimes(2);
    expect(storage.setItem).toHaveBeenCalledTimes(1);
    expect(game.announcement).toContain('Move 4. Score 20. Added 8.');
  });

  it('a slide without a merge adds no score but still counts as one move and one spawn', () => {
    const { game } = fixture({ board: board([[0, 0, 0, 2]]), score: 8, best: 16 });
    expect(game.play('left')).toBe(true);
    expect(game.score).toBe(8);
    expect(game.best).toBe(16);
    expect(game.lastGain).toBe(0);
    expect(game.moves).toBe(1);
    expect(occupied(game)).toHaveLength(2);
  });

  it('New game resets the current game and preserves the highest score', () => {
    const { game, storage } = fixture({ score: 32, best: 64, moves: 10 });
    game.lastGain = 16;
    game.newGame('800');
    expect(game.score).toBe(0);
    expect(game.best).toBe(64);
    expect(game.moves).toBe(0);
    expect(game.lastGain).toBe(0);
    expect(game.winAcknowledged).toBe(false);
    expect(game.seed).toBe('800');
    expect(occupied(game)).toHaveLength(2);
    expect(JSON.parse(storage.getItem(STORAGE_KEY)).best).toBe(64);
  });

  it('the same numeric seed and action sequence reproduce the entire game', () => {
    const { game: first } = fixture();
    const { game: second } = fixture();
    first.newGame('2048');
    second.newGame('2048');
    expect(snapshot(first)).toEqual(snapshot(second));
    for (let index = 0; index < 80; index += 1) {
      const direction = directions[index % 4];
      expect(first.play(direction)).toBe(second.play(direction));
      expect(snapshot(first)).toEqual(snapshot(second));
    }
  });

  it('resume restores the RNG position so future actions exactly match uninterrupted play', () => {
    const { game: original, storage } = fixture();
    original.newGame('7654321');
    for (let index = 0; index < 15; index += 1) original.play(directions[index % 4]);
    const resumed = new Game2048();
    resumed.initialize(storage);
    expect(snapshot(resumed)).toEqual(snapshot(original));
    expect(resumed.announcement).toContain('Saved game restored.');
    for (let index = 15; index < 80; index += 1) {
      const direction = directions[index % 4];
      expect(resumed.play(direction)).toBe(original.play(direction));
      expect(snapshot(resumed)).toEqual(snapshot(original));
    }
  });

  it('a fresh win pauses inputs, announces the result, and continues without repeating the win prompt', () => {
    const { game, storage } = fixture({ board: board([[1024, 1024]]) });
    expect(game.play('left')).toBe(true);
    expect(game.score).toBe(2048);
    expect(game.won).toBe(true);
    expect(game.showWin).toBe(true);
    expect(game.blocked).toBe(true);
    expect(game.announcement).toContain('You reached 2048.');
    const paused = snapshot(game);
    expect(game.play('right')).toBe(false);
    expect(snapshot(game)).toEqual(paused);
    game.continuePlaying();
    expect(game.winAcknowledged).toBe(true);
    expect(game.showWin).toBe(false);
    expect(game.blocked).toBe(false);
    expect(game.play('right')).toBe(true);
    expect(game.showWin).toBe(false);
    expect(game.announcement).not.toContain('Choose Keep playing');
    const resumed = new Game2048();
    resumed.initialize(storage);
    expect(resumed.winAcknowledged).toBe(true);
    expect(resumed.showWin).toBe(false);
  });

  it('a full losing board blocks every direction without consuming RNG or writing storage', () => {
    const { game, storage } = fixture({
      board: board([
        [2, 4, 2, 4],
        [4, 2, 4, 2],
        [2, 4, 2, 4],
        [4, 2, 4, 2]
      ])
    });
    const before = snapshot(game);
    const random = vi.spyOn(game, 'random');
    expect(game.over).toBe(true);
    expect(game.blocked).toBe(true);
    expect(game.announcement).toContain('Game over. No moves remain.');
    for (const direction of directions) expect(game.play(direction)).toBe(false);
    expect(snapshot(game)).toEqual(before);
    expect(random).not.toHaveBeenCalled();
    expect(storage.setItem).not.toHaveBeenCalled();
  });

  it('restores a full mergeable board as playable rather than treating fullness as game over', () => {
    const { game } = fixture({
      board: board([
        [2, 2, 8, 16],
        [4, 8, 16, 32],
        [8, 16, 32, 64],
        [16, 32, 64, 128]
      ])
    });
    expect(game.over).toBe(false);
    expect(game.play('left')).toBe(true);
    expect(game.score).toBe(4);
    expect(occupied(game)).toHaveLength(16);
  });

  it('does not require storage to play and handles security or quota errors', () => {
    const game = new Game2048();
    game.initialize(null);
    expect(game.ready).toBe(true);
    expect(game.storageAvailable).toBe(false);
    game.newGame('2');
    expect(occupied(game)).toHaveLength(2);
    const restricted = new Game2048();
    restricted.initialize({
      getItem() {
        throw new Error('SecurityError');
      },
      setItem() {
        throw new Error('QuotaExceededError');
      }
    });
    expect(restricted.ready).toBe(true);
    expect(restricted.storageAvailable).toBe(false);
    expect(occupied(restricted)).toHaveLength(2);
  });

  it('replaces broken JSON with a playable fresh game', () => {
    const storage = fakeStorage('{not valid json');
    const game = new Game2048();
    expect(() => game.initialize(storage)).not.toThrow();
    expect(game.ready).toBe(true);
    expect(game.storageAvailable).toBe(true);
    expect(occupied(game)).toHaveLength(2);
    expect(JSON.parse(storage.getItem(STORAGE_KEY)).version).toBe(1);
  });

  it('validates a new seed before changing the existing game', () => {
    const { game } = fixture();
    const before = snapshot(game);
    for (const invalid of ['-1', '1.5', 'abc', '2147483647', '9007199254740992']) {
      expect(() => game.newGame(invalid)).toThrow(RangeError);
      expect(snapshot(game)).toEqual(before);
    }
    game.newGame(' 42 ');
    expect(game.seed).toBe('42');
  });

  it('removes transient restored merge markers while preserving ids and values', () => {
    const marked = board([[2, 4]]);
    marked[0][0].merged = true;
    const { game } = fixture({ board: marked });
    expect(game.board[0][0]).toEqual({ id: 1, value: 2, merged: false });
    expect(values(game)[0]).toEqual([2, 4, 0, 0]);
  });
});

describe('saved-game validation', () => {
  const malformed = [
    ['unsupported version', { version: 2 }],
    ['negative score', { score: -1 }],
    ['fractional score', { score: 0.5 }],
    ['unsafe score', { score: Number.MAX_SAFE_INTEGER + 1 }],
    ['best below score', { score: 8, best: 4 }],
    ['negative best', { best: -1 }],
    ['string best', { best: '4' }],
    ['negative move count', { moves: -1 }],
    ['fractional move count', { moves: 1.5 }],
    ['non-boolean win acknowledgement', { winAcknowledged: 1 }],
    ['win acknowledgement without a winning tile', { winAcknowledged: true }],
    ['missing seed', { seed: undefined }],
    ['non-string seed', { seed: 42 }],
    ['negative seed', { seed: '-1' }],
    ['fractional seed', { seed: '1.2' }],
    ['overflowing seed', { seed: '2147483647' }],
    ['unsafe seed', { seed: '9007199254740992' }],
    ['seeded game missing RNG state', { randomState: null }],
    ['zero RNG state', { randomState: 0 }],
    ['overflowing RNG state', { randomState: 2147483647 }],
    ['fractional RNG state', { randomState: 1.2 }],
    ['unseeded game with RNG state', { seed: '', randomState: 42 }],
    ['missing board', { board: undefined }],
    ['empty board', { board: board([]) }],
    ['wrong board dimensions', { board: [[null]] }],
    ['invalid tile value', { board: board([[3]]) }]
  ];
  const duplicate = board([[2, 4]]);
  duplicate[0][1].id = 1;
  malformed.push(['duplicate tile ids', { board: duplicate }]);

  it.each(malformed)(
    'rejects %s without partially replacing the running game',
    (_label, overrides) => {
      const { game } = fixture();
      const before = snapshot(game);
      expect(game.restore(saved(overrides))).toBe(false);
      expect(snapshot(game)).toEqual(before);
    }
  );

  it.each([null, 0, 'saved', [], {}].map((input) => [input]))(
    'rejects non-save input %j',
    (input) => {
      const game = new Game2048();
      expect(game.restore(input)).toBe(false);
      expect(game.ready).toBe(false);
    }
  );

  it('ignores malformed saved data during initialization and overwrites it safely', () => {
    const storage = fakeStorage(JSON.stringify(saved({ moves: -1 })));
    const game = new Game2048();
    game.initialize(storage);
    expect(game.ready).toBe(true);
    expect(game.moves).toBe(0);
    expect(occupied(game)).toHaveLength(2);
    expect(JSON.parse(storage.getItem(STORAGE_KEY)).moves).toBe(0);
  });
});

describe('explicit seeded randomness', () => {
  it('uses Park–Miller reference states and produces numbers in [0, 1)', () => {
    let state = normalizeSeed(1);
    for (const expected of [16807, 282475249, 1622650073, 984943658, 1144108930]) {
      const next = nextRandom(state);
      expect(next.state).toBe(expected);
      expect(next.value).toBeGreaterThanOrEqual(0);
      expect(next.value).toBeLessThan(1);
      state = next.state;
    }
  });

  it('maps seed zero to the documented nonzero state, retaining the upper valid seed', () => {
    expect(normalizeSeed(0)).toBe(1);
    expect(normalizeSeed(2147483646)).toBe(2147483646);
  });

  it.each([-1, 0.5, 2147483647, NaN, Infinity, '42', undefined])(
    'rejects invalid seed %s',
    (seed) => {
      expect(() => normalizeSeed(seed)).toThrow(RangeError);
    }
  );
});
