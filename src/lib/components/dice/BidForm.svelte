<script>
  import { isHigherBid } from '@junli-gong/arcade-core';
  let { game, canAct, onBid, onChallenge } = $props();
  let quantity = $state(1);
  let face = $state(2);
  let diceCount = $derived(game.players.reduce((total, player) => total + player.diceCount, 0));
  let valid = $derived(
    isHigherBid({ quantity: Number(quantity), face: Number(face) }, game.bid) &&
      Number(quantity) <= diceCount
  );

  function submit(event) {
    event.preventDefault();
    if (canAct && valid) onBid({ quantity: Number(quantity), face: Number(face) });
  }
</script>

<section aria-labelledby="action-title">
  <h2 id="action-title">Your move</h2>
  <form onsubmit={submit}>
    <label for="quantity">Quantity</label>
    <select id="quantity" bind:value={quantity} disabled={!canAct}>
      {#each Array.from({ length: diceCount }, (_, index) => index + 1) as count}
        <option value={count}>{count}</option>
      {/each}
    </select>
    <label for="face">Face</label>
    <select id="face" bind:value={face} disabled={!canAct}>
      {#each [2, 3, 4, 5, 6] as value}
        <option {value}>{value}</option>
      {/each}
    </select>
    <button class="button" type="submit" disabled={!canAct || !valid}>Bid</button>
  </form>
  <button class="challenge" type="button" disabled={!canAct || !game.bid} onclick={onChallenge}>
    Challenge the bid
  </button>
  {#if canAct && !valid}<p class="hint">Choose a bid higher than the current one.</p>{/if}
</section>

<style>
  h2 {
    margin: 0 0 0.75rem;
    font-size: var(--text-xl);
  }
  form {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    gap: 0.5rem;
  }
  label {
    align-self: center;
    font-weight: 650;
  }
  select {
    min-width: 4rem;
    min-height: var(--target-size);
    padding: 0.4rem;
    border: 1px solid var(--color-muted);
    border-radius: var(--radius-sm);
    background: var(--color-paper);
    color: var(--color-ink);
  }
  button {
    min-height: var(--target-size);
  }
  .challenge {
    margin-top: 0.6rem;
    padding: 0.5rem 0.8rem;
    border: 1px solid var(--color-accent);
    border-radius: var(--radius-sm);
    background: var(--color-paper);
    color: var(--color-accent);
    font: inherit;
    font-weight: 650;
  }
  .hint {
    font-size: var(--text-sm);
  }
</style>
