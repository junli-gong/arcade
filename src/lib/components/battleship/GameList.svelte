<script>
  import { resolve } from '$app/paths';
  import ActionForm from '../ActionForm.svelte';
  let { title, games, empty, user, waiting = false } = $props();
  const room = (id) => resolve('/games/battleship/[id]', { id });
  function state(game) {
    if (game.status === 'waiting') return 'Waiting for a second player';
    if (game.status === 'finished') return game.players[game.winner] + ' won';
    return game.you === game.turn ? 'Your turn' : game.players[game.turn] + '’s turn';
  }
</script>

<section class="game-list">
  <h2>{title}</h2>
  {#if games.length}
    <ul>
      {#each games as game (game.id)}
        <li>
          <div><strong>{game.players.join(' vs. ')}</strong><span>{state(game)}</span></div>
          {#if waiting && game.you === null}
            {#if user}
              <ActionForm action="?/join"
                >{#snippet children(pending)}
                  <input type="hidden" name="id" value={game.id} />

                  <button class="button button--secondary" disabled={pending}
                    >{pending ? 'Joining…' : 'Join game'}</button
                  >
                {/snippet}
              </ActionForm>
            {:else}
              <a href={resolve('login')}>Log in to join</a>
            {/if}
          {:else}
            <a href={room(game.id)}>
              {game.status === 'finished' ? 'View result' : 'Open game'}
            </a>
          {/if}
        </li>
      {/each}
    </ul>
  {:else}<p class="muted">{empty}</p>{/if}
</section>

<style>
  .game-list {
    padding: var(--space-6);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-lg);
    background: var(--color-surface);
  }
  h2 {
    font-size: var(--text-xl);
  }
  ul,
  p {
    margin: 0;
    padding: 0;
  }
  ul {
    list-style: none;
  }
  li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.75rem;
    padding-block: 0.6rem;
  }
  li + li {
    border-block-start: 1px solid var(--color-line);
  }
  li div {
    min-width: 0;
    overflow-wrap: anywhere;
  }
  li span {
    display: block;
    color: var(--color-muted);
    font-size: var(--text-sm);
  }
  li a {
    display: inline-flex;
    align-items: center;
    min-height: var(--target-size);
  }
</style>
