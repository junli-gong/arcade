<script>
  import { onMount } from 'svelte';
  import { resolve } from '$app/paths';
  import ActionForm from '#lib/components/ActionForm.svelte';
  import Announcer from '#lib/components/game2048/Announcer.svelte';
  import Die from '#lib/components/dice/Die.svelte';
  import PlayerList from '#lib/components/dice/PlayerList.svelte';
  import BidForm from '#lib/components/dice/BidForm.svelte';
  import RevealPanel from '#lib/components/dice/RevealPanel.svelte';
  import { LiveRoom } from '#lib/realtime/LiveRoom.svelte.js';

  let { data, form } = $props();
  let room = $state(null);
  let now = $state(Date.now());
  let member = $derived(
    data.user && data.game.players.some((player) => player.userId === data.user.id)
  );
  let game = $derived(room?.game ?? data.game);
  let connected = $derived(room?.status === 'open');
  let onlineCount = $derived(game.players.filter((player) => player.online).length);
  let canAct = $derived(connected && game.status === 'active' && game.turn === game.yourSeat);
  let winner = $derived(game.players.find((player) => player.userId === game.winnerId));

  onMount(() => {
    const clock = setInterval(() => {
      now = Date.now();
    }, 1000);
    if (member) {
      room = new LiveRoom(data.game.id);
      room.start();
    }
    return () => {
      clearInterval(clock);
      room?.stop();
    };
  });
</script>

<svelte:head><title>Liar’s Dice room | Junli’s Arcade</title></svelte:head>
<a href={resolve('games/liars-dice')}>← Liar’s Dice lobby</a>
<h1>Liar’s Dice</h1>

<p class="room-link">
  Room link
  <code>/games/liars-dice/{data.game.id}</code>
</p>

{#if form?.message}
  <p class="problem" role="alert">{form.message}</p>
{/if}

{#if room?.problem}
  <p class="problem" role="alert">{room.problem}</p>
{/if}

{#if member}
  <p class="connection" role="status">
    {room?.status === 'open'
      ? 'Live connection active'
      : room?.status === 'login'
        ? 'Your session ended. Log in again.'
        : room?.status === 'reconnecting'
          ? 'Connection lost. Reconnecting…'
          : 'Waking the game server and connecting…'}
    {#if room?.status === 'login'}
      <a
        href={resolve('login') + '?next=' + encodeURIComponent('/games/liars-dice/' + data.game.id)}
        >Log in</a
      >
    {/if}
  </p>
{:else if game.status === 'waiting' && data.user}
  <ActionForm action="?/join">
    {#snippet children(pending)}
      <button class="button" disabled={pending}>{pending ? 'Joining…' : 'Join room'}</button>
    {/snippet}
  </ActionForm>
{:else if game.status === 'waiting'}
  <p>
    <a href={resolve('login') + '?next=' + encodeURIComponent('/games/liars-dice/' + data.game.id)}
      >Log in</a
    >

    to join this room.
  </p>
{:else if game.status === 'active'}
  <p>This game has already started. New players cannot join.</p>
{/if}

<div class="room-grid">
  <PlayerList
    players={game.players}
    turn={game.turn}
    graceDeadline={game.graceDeadline}
    {now}
    youId={data.user?.id}
  />

  <div class="play-area">
    {#if game.status === 'waiting'}
      <section class="panel">
        <h2>Waiting for players</h2>
        <p>Share the room link. Three players must be online to begin.</p>
        {#if member}
          <button
            class="button"
            disabled={!connected || onlineCount < 3}
            onclick={() => room?.send('start')}>Start game</button
          >
          <p>{onlineCount} online · {game.players.length} joined</p>
        {/if}
      </section>
    {:else if game.status === 'active'}
      <section class="panel" aria-labelledby="round-title">
        <h2 id="round-title">Round {game.round}</h2>
        <p class="turn">
          {game.turn === game.yourSeat && member
            ? 'Your turn'
            : `${game.players[game.turn]?.username ?? 'Another player'}’s turn`}
        </p>
        <p>
          {game.bid
            ? `${game.players[game.bid.seat].username} bids ${game.bid.quantity} of face ${game.bid.face}`
            : 'No bid yet this round.'}
        </p>
        {#if member}
          <h3>Your dice</h3>
          <div class="dice">
            {#each game.yourDice ?? [] as face}
              <Die {face} />
            {/each}

            {#if !game.yourDice?.length}
              <span>Waiting for your private dice…</span>
            {/if}
          </div>
        {/if}
      </section>

      {#if member}
        <BidForm
          {game}
          {canAct}
          onBid={(bid) => room?.send('bid', bid)}
          onChallenge={() => room?.send('challenge')}
        />{/if}
    {:else}
      <section class="panel">
        <h2>Game over</h2>
        <p>{winner?.username ?? 'A player'} won the game.</p>
        <a class="button" href={resolve('games/liars-dice')}>Back to lobby</a>
      </section>
    {/if}
    {#if game.lastReveal}<RevealPanel reveal={game.lastReveal} />{/if}
  </div>
</div>

<Announcer message={room?.announcement ?? ''} />

<style>
  h1 {
    margin-bottom: 0.4rem;
  }
  .room-link {
    overflow-wrap: anywhere;
    font-size: var(--text-sm);
  }
  .room-link code {
    padding: 0.2rem 0.35rem;
    background: var(--color-accent-soft);
  }
  .connection {
    padding: 0.65rem 0.9rem;
    border-radius: var(--radius-sm);
    background: var(--color-accent-soft);
  }
  .room-grid {
    display: grid;
    gap: 1rem;
    align-items: start;
    margin-top: 1rem;
  }
  .play-area {
    display: grid;
    gap: 1rem;
    min-width: 0;
  }
  .panel,
  .play-area :global(section:not(.panel)) {
    padding: clamp(1rem, 3vw, 1.5rem);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-lg);
    background: var(--color-surface);
  }
  h2 {
    margin: 0 0 0.75rem;
    font-size: var(--text-xl);
  }
  h3 {
    margin: 0 0 0.5rem;
    font-size: var(--text-base);
  }
  .turn {
    font-weight: 700;
    color: var(--color-accent);
  }
  .dice {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem;
  }
  @media (min-width: 48rem) {
    .room-grid {
      grid-template-columns: minmax(15rem, 0.9fr) minmax(0, 1.1fr);
    }
  }
</style>
