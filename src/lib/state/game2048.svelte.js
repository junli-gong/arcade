import { move, spawn, canMove, hasMoves } from '@junli-gong/arcade-core';
import { nextRandom, normalizeSeed } from './random.js';

const STORAGE_KEY = 'junlis-arcade:2048:v1';
const emptyBoard = () => Array.from({ length: 4 }, () => Array(4).fill(null));
const nonnegative = (value) => Number.isSafeInteger(value) && value >= 0;

export class Game2048 {
  board = $state(emptyBoard());
  score = $state(0);
  best = $state(0);
  moves = $state(0);
  lastGain = $state(0);
  seed = $state('');
  randomState = null;
  winAcknowledged = $state(false);
  ready = $state(false);
  storageAvailable = $state(true);
  announcement = $state('Loading your game.');
  storage = null;

  tiles = $derived(
    this.board.flatMap((row, r) =>
      row.flatMap((tile, col) => (tile ? [{ ...tile, row: r, col }] : []))
    )
  );
  won = $derived(this.tiles.some((tile) => tile.value >= 2048));
  over = $derived(this.ready && !hasMoves(this.board));
  showWin = $derived(this.won && !this.winAcknowledged);
  blocked = $derived(!this.ready || this.showWin || this.over);

  initialize(storage) {
    if (this.ready) return;
    this.storage = storage ?? null;
    this.storageAvailable = !!storage;
    let saved;
    try {
      saved = storage?.getItem(STORAGE_KEY);
    } catch {
      this.storageAvailable = false;
    }
    if (saved) {
      try {
        if (this.restore(JSON.parse(saved))) return;
      } catch {
        /* Replace malformed JSON with a fresh game. */
      }
    }
    this.newGame();
  }

  restore(saved) {
    try {
      if (
        saved?.version !== 1 ||
        !nonnegative(saved.score) ||
        !nonnegative(saved.best) ||
        !nonnegative(saved.moves) ||
        saved.best < saved.score ||
        typeof saved.winAcknowledged !== 'boolean'
      )
        return false;
      hasMoves(saved.board);
      if (!saved.board.some((row) => row.some(Boolean))) return false;
      if (saved.winAcknowledged && !saved.board.flat().some((tile) => tile?.value >= 2048))
        return false;
      if (saved.seed !== '' && (typeof saved.seed !== 'string' || !/^\d+$/.test(saved.seed)))
        return false;
      if (saved.seed !== '') {
        normalizeSeed(Number(saved.seed));
        if (
          !Number.isInteger(saved.randomState) ||
          saved.randomState < 1 ||
          saved.randomState > 2147483646
        )
          return false;
      } else if (saved.randomState !== null) return false;
      this.board = saved.board.map((row) =>
        row.map((tile) => (tile ? { id: tile.id, value: tile.value, merged: false } : null))
      );
      this.score = saved.score;
      this.best = saved.best;
      this.moves = saved.moves;
      this.seed = saved.seed;
      this.randomState = saved.randomState;
      this.winAcknowledged = saved.winAcknowledged;
      this.lastGain = 0;
      this.ready = true;
      this.announcement = `Saved game restored. Score ${this.score}. Best ${this.best}.${this.resultAnnouncement()}`;
      return true;
    } catch {
      return false;
    }
  }

  random() {
    if (this.randomState === null) return Math.random();
    const next = nextRandom(this.randomState);
    this.randomState = next.state;
    return next.value;
  }

  newGame(seed = this.seed) {
    const text = String(seed).trim();
    if (text !== '' && !/^\d+$/.test(text)) throw new RangeError('Enter a whole-number seed.');
    this.randomState = text === '' ? null : normalizeSeed(Number(text));
    this.seed = text;
    this.score = 0;
    this.moves = 0;
    this.lastGain = 0;
    this.winAcknowledged = false;
    this.board = spawn(
      spawn(emptyBoard(), () => this.random()),
      () => this.random()
    );
    this.ready = true;
    this.announcement = `New game. Score 0. Best ${this.best}.${text === '' ? '' : ` Seed ${text}.`}`;
    this.save();
  }

  play(direction) {
    if (this.blocked || !canMove(this.board, direction)) return false;
    const moved = move(this.board, direction);
    this.lastGain = moved.flat().reduce((sum, tile) => sum + (tile?.merged ? tile.value : 0), 0);
    this.score += this.lastGain;
    this.best = Math.max(this.best, this.score);
    this.moves += 1;
    this.board = spawn(moved, () => this.random());
    this.announcement = `Move ${this.moves}. Score ${this.score}.${this.lastGain ? ` Added ${this.lastGain}.` : ''}${this.resultAnnouncement()}`;
    this.save();
    return true;
  }

  continuePlaying() {
    this.winAcknowledged = true;
    this.announcement = `Keep playing. Score ${this.score}.${this.over ? ' Game over. No moves remain.' : ''}`;
    this.save();
  }

  resultAnnouncement() {
    if (this.showWin) return ' You reached 2048. Choose Keep playing or New game.';
    if (this.over) return ' Game over. No moves remain.';
    return '';
  }

  save() {
    try {
      this.storage?.setItem(
        STORAGE_KEY,
        JSON.stringify({
          version: 1,
          board: this.board,
          score: this.score,
          best: this.best,
          moves: this.moves,
          seed: this.seed,
          randomState: this.randomState,
          winAcknowledged: this.winAcknowledged
        })
      );
    } catch {
      this.storageAvailable = false;
    }
  }
}

// One browser session shares a game across route changes. Nothing reads browser APIs during SSR.
export const game2048 = new Game2048();
