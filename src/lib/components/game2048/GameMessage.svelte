<script>
  import { prefersReducedMotion } from 'svelte/motion';
  import { fade } from 'svelte/transition';

  let { won = false, over = false, oncontinue, onnewgame } = $props();
</script>

{#if won || over}
  <section
    class="game-message"
    aria-label="Game result"
    transition:fade={{ duration: prefersReducedMotion.current ? 0 : 160 }}
  >
    <h2>{won ? 'You made 2048.' : 'Game over.'}</h2>
    <p>
      {won
        ? 'A little patience adds up. Keep going and see how far you can reach.'
        : 'There are no moves left. Start a fresh board and try a new approach.'}
    </p>
    <div class="actions">
      {#if won}
        <button type="button" class="button" onclick={oncontinue}>Keep playing</button>
      {/if}
      <button type="button" class="button button--secondary" onclick={onnewgame}>New game</button>
    </div>
  </section>
{/if}

<style>
  .game-message {
    padding: var(--space-6);
    border: var(--line-thin) solid var(--color-line);
    border-radius: var(--radius-lg);
    background: var(--color-accent-soft);
  }

  h2 {
    margin-bottom: var(--space-2);
    font-size: var(--text-xl);
  }
  p {
    margin-bottom: var(--space-4);
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
  }
</style>
