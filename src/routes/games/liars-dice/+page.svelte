<script>
  import { resolve } from '$app/paths';
  import ActionForm from '$lib/components/ActionForm.svelte';
  let { data, form } = $props();
  let groups = $derived([
    ...(data.user ? [{ title: 'Your rooms', games: data.lobby.mine }] : []),
    { title: 'Open rooms', games: data.lobby.waiting },
    { title: 'Finished games', games: data.lobby.finished }
  ]);
</script>

<svelte:head>
  <title>Liar’s Dice | Junli’s Arcade</title>
  <meta name="description" content="Join a live multiplayer Liar’s Dice room." />
</svelte:head>

<header class="intro">
  <div>
    <h1>Liar’s Dice</h1>
    <p>Read the table, raise the bid or challenge. One die is wild. Last player with dice wins.</p>
  </div>
  {#if data.user}
    <ActionForm action="?/create">
      {#snippet children(pending)}
        <button class="button" disabled={pending}>{pending ? 'Creating…' : 'Create room'}</button>
      {/snippet}
    </ActionForm>
  {:else}
    <a class="button" href={resolve('/login') + '?next=%2Fgames%2Fliars-dice'}>Log in to play</a>
  {/if}
</header>

{#if form?.message}<p class="problem" role="alert">{form.message}</p>{/if}

<div class="groups">
  {#each groups as group (group.title)}
    <section aria-label={group.title}>
      <h2>{group.title}</h2>
      {#if group.games.length}
        <ul>
          {#each group.games as game (game.id)}
            <li>
              <a href={resolve('/games/liars-dice/[id]', { id: game.id })}>
                <strong>{game.players.map((player) => player.username).join(' · ')}</strong>
                <span
                  >{game.status === 'waiting'
                    ? `${game.players.length}/6 players · waiting`
                    : game.status === 'active'
                      ? `Round ${game.round} · in progress`
                      : `Winner ${game.players.find((player) => player.userId === game.winnerId)?.username ?? ''}`}</span
                >
              </a>
            </li>
          {/each}
        </ul>
      {:else}
        <p>
          {group.title === 'Open rooms'
            ? 'No rooms are waiting for players.'
            : group.title === 'Your rooms'
              ? 'Create a room to start playing.'
              : 'Finished games will appear here.'}
        </p>
      {/if}
    </section>
  {/each}
</div>

<style>
  .intro {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }
  .intro p {
    max-width: 45rem;
  }
  .groups {
    display: grid;
    gap: 1rem;
  }
  .groups section {
    padding: clamp(1rem, 3vw, 1.5rem);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-lg);
    background: var(--color-surface);
  }
  h2 {
    margin: 0 0 0.8rem;
    font-size: var(--text-xl);
  }
  ul {
    display: grid;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  li a {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.2rem 1rem;
    padding: 0.65rem;
    border-radius: var(--radius-sm);
    color: var(--color-accent);
  }
  li a:hover {
    background: var(--color-accent-soft);
  }
  li strong {
    overflow-wrap: anywhere;
  }
  li span {
    color: var(--color-muted);
  }
</style>
