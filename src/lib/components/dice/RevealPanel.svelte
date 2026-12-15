<script>
  import Die from './Die.svelte';
  let { reveal } = $props();
</script>

<section aria-labelledby="reveal-title">
  <h2 id="reveal-title">Last challenge</h2>
  <p>
    The bid was {reveal.bid.quantity} of face {reveal.bid.face}. There were {reveal.count} matching dice.
    <strong>{reveal.players[reveal.loser].username} lost a die.</strong>
  </p>
  <div class="revealed">
    {#each reveal.players as player (player.userId)}
      <div>
        <h3>{player.username}</h3>
        <div class="dice">
          {#each player.dice as face}<Die {face} />{/each}
        </div>
      </div>
    {/each}
  </div>
</section>

<style>
  h2 {
    margin: 0 0 0.5rem;
    font-size: var(--text-xl);
  }
  p {
    margin: 0 0 0.8rem;
  }
  h3 {
    margin: 0 0 0.35rem;
    font-size: var(--text-base);
  }
  .revealed {
    display: grid;
    gap: 0.6rem;
  }
  .dice {
    display: flex;
    flex-wrap: wrap;
    gap: 0.2rem;
  }
</style>
