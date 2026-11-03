<script>
  import { onMount } from 'svelte';
  import { game2048 as game } from '$lib/state/game2048.svelte.js';
  import Board from '$lib/components/game2048/Board.svelte';
  import ScoreBoard from '$lib/components/game2048/ScoreBoard.svelte';
  import ArrowPad from '$lib/components/game2048/ArrowPad.svelte';
  import GameMessage from '$lib/components/game2048/GameMessage.svelte';
  import Announcer from '$lib/components/game2048/Announcer.svelte';
  import '$lib/styles/tiles.css';

  let seedInput = $state('');
  let seedError = $state('');

  onMount(() => {
    let storage;
    try {
      storage = window.localStorage;
    } catch {
      storage = null;
    }
    game.initialize(storage);
    seedInput = game.seed;
  });

  function handleKey(event) {
    if (
      event.defaultPrevented ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      (event.target instanceof HTMLElement &&
        event.target.closest('input, textarea, select, [contenteditable="true"], [role="textbox"]'))
    )
      return;
    const directions = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
    const direction = directions[event.key];
    if (!direction) return;
    event.preventDefault();
    game.play(direction);
  }

  function startSeeded(event) {
    event.preventDefault();
    seedError = '';
    try {
      game.newGame(seedInput);
    } catch (error) {
      seedError = error.message;
    }
  }
</script>

<svelte:head>
  <title>2048 | Junli’s Arcade</title>
  <meta
    name="description"
    content="A calm, forest-green 2048. Merge matching tiles with arrow keys or swipe. Save your progress and replay a numbered seed."
  />
</svelte:head>

<svelte:window onkeydown={handleKey} />

<div class="game-layout">
  <section class="play-area" aria-labelledby="game-title">
    <div class="game-header">
      <h1 id="game-title">2048<span>.</span></h1>
      <ScoreBoard score={game.score} best={game.best} lastGain={game.lastGain} />
    </div>
    <div class="game-toolbar">
      <p id="game-instructions">Move. Merge. Make 2048.</p>
      <button
        class="button"
        onclick={() => {
          game.newGame();
          seedError = '';
        }}
        disabled={!game.ready}>New game</button
      >
    </div>
    <Board
      tiles={game.tiles}
      disabled={game.blocked}
      onmove={(direction) => game.play(direction)}
    />
    <ArrowPad disabled={game.blocked} onmove={(direction) => game.play(direction)} />
    <GameMessage
      won={game.showWin}
      over={game.over}
      oncontinue={() => game.continuePlaying()}
      onnewgame={() => game.newGame()}
    />
    <Announcer message={game.announcement} />
  </section>

  <aside class="game-guide" aria-labelledby="how-title">
    <section>
      <h2 id="how-title">A little patience<br />adds up.</h2>
      <p>
        Use the <strong>arrow keys</strong> to slide the board. Two matching tiles become one, and each
        merge adds to your score.
      </p>
      <p>
        Reach <strong>2048</strong>, then keep going. On a phone, swipe the board or use the arrow
        buttons.
      </p>
      <p class="save-note">
        {game.storageAvailable
          ? 'Your board and best score save automatically on this device.'
          : 'Storage is unavailable. You can still play this visit.'}
      </p>
    </section>
    <form class="seed-form" onsubmit={startSeeded}>
      <label for="game-seed">Play the same board again.</label>
      <p id="seed-help">
        A seed repeats the starting board and new tiles for the same moves. Leave it blank for a
        random game.
      </p>
      <div class="seed-controls">
        <input
          id="game-seed"
          type="text"
          inputmode="numeric"
          pattern="[0-9]*"
          bind:value={seedInput}
          placeholder="Optional number"
          aria-describedby={seedError ? 'seed-help seed-error' : 'seed-help'}
          aria-invalid={!!seedError}
          maxlength="10"
        />
        <button class="button button--secondary" type="submit" disabled={!game.ready}>Start</button>
      </div>
      {#if seedError}<p class="seed-error" id="seed-error" role="alert">{seedError}</p>{/if}
    </form>
    <details class="rules">
      <summary>The small print</summary>
      <p>
        New tiles are 2 (90%) or 4 (10%). Each tile merges once per move. A move that leaves the
        board unchanged adds no tile.
      </p>
      <p>
        Seed range: 0–2147483646. New game keeps your best score and restarts the current seed, if
        one is active.
      </p>
    </details>
  </aside>
</div>

<style>
  .game-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-8);
    align-items: start;
  }
  .play-area {
    min-width: 0;
    width: min(100%, 30rem);
    margin-inline: auto;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-4);
  }
  .game-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-3);
  }
  h1 {
    margin: 0;
    font-size: clamp(2.5rem, 10vw, 4.5rem);
    line-height: 1;
  }
  h1 span {
    color: var(--color-accent);
  }
  .game-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
  }
  .game-toolbar p {
    margin: 0;
    font-size: var(--text-sm);
  }
  .game-toolbar button {
    padding: var(--space-2) var(--space-4);
    white-space: nowrap;
  }
  .game-guide {
    display: grid;
    gap: var(--space-6);
    min-width: 0;
  }
  h2 {
    font-size: clamp(var(--text-2xl), 4vw, var(--text-3xl));
  }
  .save-note {
    color: var(--color-muted);
    font-size: var(--text-sm);
  }
  .seed-form {
    border-top: var(--line-thin) solid var(--color-line);
    padding-top: var(--space-6);
  }
  label {
    font-weight: 650;
    display: block;
    margin-bottom: var(--space-2);
  }
  .seed-form p,
  .rules p {
    font-size: var(--text-sm);
    color: var(--color-muted);
  }
  .seed-controls {
    display: flex;
    gap: var(--space-2);
  }
  input {
    width: 100%;
    min-width: 0;
    min-height: var(--target-size);
    padding: var(--space-2) var(--space-3);
    border: var(--line-thin) solid var(--color-muted);
    border-radius: var(--radius-sm);
    background: var(--color-surface);
    color: var(--color-ink);
  }
  .seed-controls button {
    padding: var(--space-2) var(--space-4);
  }
  .seed-error {
    margin-top: var(--space-2);
    color: #9b2626 !important;
  }
  summary {
    min-height: var(--target-size);
    display: list-item;
    padding-block: var(--space-2);
    font-weight: 600;
    color: var(--color-accent);
  }
  .rules p:first-of-type {
    margin-top: var(--space-3);
  }
  @media (min-width: 52rem) {
    .game-layout {
      grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
      gap: var(--space-16);
      max-width: 64rem;
      margin-inline: auto;
    }
    .play-area {
      margin-inline: 0;
    }
    .game-guide {
      padding-top: var(--space-4);
    }
  }
  @media (max-width: 40rem) {
    .play-area {
      gap: var(--space-2);
    }
    :global(.page:has(.game-layout)) {
      padding-top: var(--space-4);
    }
  }
</style>
