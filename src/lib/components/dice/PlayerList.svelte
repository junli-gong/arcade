<script>
  let { players, turn, graceDeadline = null, now = Date.now(), youId = null } = $props();
  let secondsLeft = $derived(
    graceDeadline ? Math.max(0, Math.ceil((new Date(graceDeadline).getTime() - now) / 1000)) : null
  );
</script>

<section aria-labelledby="players-title">
  <h2 id="players-title">Players</h2>
  <ol>
    {#each players as player, seat (player.userId)}
      <li class:acting={turn === seat}>
        <div class="identity">
          <strong>{player.username}{player.userId === youId ? ' (you)' : ''}</strong>
          <span
            >{player.online === undefined
              ? 'Connecting'
              : player.online
                ? 'Online'
                : 'Offline'}</span
          >
        </div>
        <div class="details">
          <span>{player.diceCount} {player.diceCount === 1 ? 'die' : 'dice'}</span>
          {#if player.forfeited}<span>Forfeited</span>{/if}
          {#if turn === seat}<span>Turn{secondsLeft !== null ? ` · ${secondsLeft}s left` : ''}</span
            >{/if}
        </div>
      </li>
    {/each}
  </ol>
</section>

<style>
  section {
    min-width: 0;
  }
  h2 {
    margin: 0 0 0.75rem;
    font-size: var(--text-xl);
  }
  ol {
    display: grid;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  li {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.4rem 1rem;
    padding: 0.7rem 0.85rem;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-sm);
    background: var(--color-surface);
  }
  li.acting {
    border-left: 0.35rem solid var(--color-accent);
  }
  .identity,
  .details {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.4rem 0.8rem;
  }
  .identity strong {
    overflow-wrap: anywhere;
  }
  .identity span,
  .details {
    font-size: var(--text-sm);
  }
</style>
