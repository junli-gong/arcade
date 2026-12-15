<script>
  let { data } = $props();
</script>

<svelte:head><title>High Scores | Junli’s Arcade</title></svelte:head>
<h1>High Scores</h1>
<p>Liar’s Dice victories</p>
{#if data.players.length}
  <ol class="scores">
    {#each data.players as player (player.userId)}
      <li>
        <strong>{player.username}</strong><span
          >{player.wins} {player.wins === 1 ? 'win' : 'wins'}</span
        >
      </li>
    {/each}
  </ol>
{:else}
  <p>No completed games yet.</p>
{/if}

<style>
  .scores {
    display: grid;
    gap: 0.5rem;
    max-width: 40rem;
    padding-left: 1.5rem;
  }
  li {
    padding: 0.8rem 1rem;
    border: 1px solid var(--color-line);
    border-radius: var(--radius-sm);
    background: var(--color-surface);
  }
  li strong {
    overflow-wrap: anywhere;
  }
  li span {
    float: right;
  }
</style>
