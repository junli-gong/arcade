<script>
  import { resolve } from '$app/paths';
  import { isGameComplete } from '@junli-gong/arcade-core';
  import Refresh from '#lib/components/battleship/Refresh.svelte';
  import ActionForm from '#lib/components/ActionForm.svelte';
  import SeaBoard from '#lib/components/battleship/SeaBoard.svelte';
  let { data, form } = $props();
  let game = $derived(data.game);
  let spectator = $derived(game.you === null);
  let target = $derived(game.you === 1 ? 0 : 1);
  let canFire = $derived(
    !spectator &&
      game.status === 'active' &&
      game.turn === game.you &&
      !isGameComplete(game.boards[target])
  );
  let message = $derived.by(() => {
    if (game.status === 'waiting') return 'Waiting for a second player';
    if (game.status === 'finished') {
      if (spectator) return game.players[game.winner] + ' won';
      return game.winner === game.you
        ? 'You won!'
        : 'You lost. ' + game.players[game.winner] + ' won.';
    }
    return canFire ? 'Your turn' : game.players[game.turn] + '’s turn';
  });
  let last = $derived(game.lastShot);
</script>

<svelte:head><title>Battleship game | Junli’s Arcade</title></svelte:head>
<a class="back" href={resolve('games/battleship')}>← Battleship lobby</a>
<h1>{game.players.join(' vs. ')}</h1>
<div class="turn">
  <div role="status" aria-live="polite" aria-atomic="true">
    <strong>{message}</strong>
    {#if last}
      <span>
        {game.players[last.by]} called {'ABCDEFGHIJ'[last.x]}{last.y + 1} — {last.result}{last.sunk
          ? ', ' + last.sunk + ' sunk'
          : ''}.
      </span>
    {/if}
  </div>
  {#if game.status !== 'finished'}
    <Refresh href={resolve('/games/battleship/[id]', { id: game.id })} label="Refresh game" />
  {/if}
</div>
{#if form?.message}<p role="alert" class="problem">
    {form.message}
    <a data-sveltekit-reload href={resolve('/games/battleship/[id]', { id: game.id })}
      >Refresh game</a
    >
  </p>{/if}
{#if game.status === 'waiting' && spectator}
  <ActionForm action="?/join"
    >{#snippet children(pending)}<button class="button" disabled={pending}
        >{pending ? 'Joining…' : 'Join game'}</button
      >{/snippet}</ActionForm
  >
{:else}
  {#if canFire}<p>
      Choose a square on the opposing board to fire. Use the arrow keys to move and Enter or Space
      to fire.
    </p>
  {:else if game.status === 'active'}<p>Refresh the game after your opponent takes a turn.</p>{/if}
  <p class="legend" aria-label="Board symbols">
    <span>▰ Ship</span><span>• Miss</span><span>× Hit</span><span># Sunk</span>
  </p>
  <div class="boards">
    {#if canFire}
      <ActionForm action="?/shoot">
        {#snippet children(pending)}
          <SeaBoard board={game.boards[target]} title="Opponent’s waters" interactive {pending} />

          {#if pending}
            <p role="status">Recording shot…</p>
          {/if}
        {/snippet}
      </ActionForm>
    {:else if game.status !== 'waiting'}
      <SeaBoard
        board={game.boards[target]}
        title={spectator ? game.players[target] + '’s waters' : 'Opponent’s waters'}
      />
    {/if}
    <SeaBoard
      board={game.boards[game.you ?? 0]}
      title={spectator ? game.players[0] + '’s waters' : 'Your fleet'}
      own={!spectator}
    />
  </div>
{/if}

<style>
  h1 {
    font-size: clamp(2rem, 5vw, 3.5rem);
    overflow-wrap: anywhere;
  }
  .back {
    display: inline-block;
    margin-bottom: 1rem;
  }
  .turn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
    padding: 1rem 1.25rem;
    margin-block: 1.25rem;
    border-radius: var(--radius-lg);
    background: var(--color-accent-soft);
  }
  .turn strong,
  .turn span {
    display: block;
    overflow-wrap: anywhere;
  }
  .turn strong {
    font-size: var(--text-xl);
  }
  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem 1.1rem;
    color: var(--color-muted);
  }
  .boards {
    display: grid;
    gap: 1.25rem;
    align-items: start;
  }
  .boards > :global(*) {
    min-width: 0;
  }
  @media (min-width: 50rem) {
    .boards {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
</style>
