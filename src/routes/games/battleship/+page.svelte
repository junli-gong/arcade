<script>
  import { resolve } from '$app/paths';
  import GameList from '#lib/components/battleship/GameList.svelte';
  import Refresh from '#lib/components/battleship/Refresh.svelte';
  import ActionForm from '#lib/components/ActionForm.svelte';
  let { data, form } = $props();
</script>

<svelte:head
  ><title>Battleship | Junli’s Arcade</title><meta
    name="description"
    content="Join a two-player Battleship game or watch a finished match."
  /></svelte:head
>
<header class="lobby-head">
  <div>
    <h1>Battleship</h1>
    <p class="intro">Take turns calling squares on a 10 × 10 board. Sink all five ships to win.</p>
  </div>
  {#if data.user}
    <ActionForm action="?/create"
      >{#snippet children(pending)}
        <button class="button" disabled={pending}>{pending ? 'Creating…' : 'Create game'}</button>
      {/snippet}
    </ActionForm>
  {:else}
    <a class="button" href={resolve('login')}>Log in to play</a>
  {/if}
</header>

{#if form?.message}
  <p class="problem" role="alert">
    {form.message}

    <a data-sveltekit-reload href={resolve('games/battleship')}>Refresh lobby</a>
  </p>
{/if}

<div class="lobby">
  <div class="lists">
    {#if data.user}<GameList
        title="Your games"
        games={data.lobby.mine}
        user={data.user}
        empty="You haven’t joined a game yet."
      />{/if}
    <GameList
      title="Open games"
      games={data.lobby.waiting}
      user={data.user}
      waiting
      empty="No games are waiting for a second player."
    />
    <GameList
      title="Finished games"
      games={data.lobby.finished}
      user={data.user}
      empty="Completed games will appear here."
    />
  </div>
  <aside>
    <h2>How to play</h2>
    <p>
      Each player starts with five ships of lengths 5, 4, 3, 3 and 2. Only you can see your fleet.
    </p>
    <p>
      The creator takes the first turn. Choose one square on your opponent’s board, then wait for
      their move. Refresh the game to see their turn.
    </p>

    <Refresh href={resolve('games/battleship')} label="Refresh lobby" />
  </aside>
</div>

<style>
  .lobby-head {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
  }
  .intro {
    margin: 0;
  }
  .lobby,
  .lists {
    display: grid;
    gap: 1rem;
    align-items: start;
  }
  aside {
    padding: 1.5rem;
    background: var(--color-accent-soft);
    border-radius: var(--radius-lg);
  }
  aside h2 {
    font-size: var(--text-xl);
  }
  @media (min-width: 50rem) {
    .lobby {
      grid-template-columns: minmax(0, 2fr) minmax(15rem, 1fr);
      gap: 1.5rem;
    }
  }
</style>
