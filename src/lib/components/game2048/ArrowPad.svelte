<script>
  let { onmove, disabled = false } = $props();
  const arrows = [
    { direction: 'left', symbol: '←' },
    { direction: 'up', symbol: '↑' },
    { direction: 'down', symbol: '↓' },
    { direction: 'right', symbol: '→' }
  ];
</script>

<div class="arrow-pad" role="group" aria-label="Move tiles">
  {#each arrows as arrow (arrow.direction)}
    <button
      type="button"
      aria-label={`Move ${arrow.direction}`}
      {disabled}
      onclick={() => onmove?.(arrow.direction)}
    >
      <span aria-hidden="true">{arrow.symbol}</span>
    </button>
  {/each}
</div>

<style>
  .arrow-pad {
    display: none;
  }

  @media (max-width: 40rem), (pointer: coarse) {
    .arrow-pad {
      display: grid;
      grid-template-columns: repeat(4, minmax(var(--target-size), 1fr));
      gap: var(--space-2);
      width: min(100%, 30rem);
    }

    button {
      display: grid;
      place-items: center;
      min-width: var(--target-size);
      min-height: 3rem;
      padding: var(--space-1);
      border: var(--line-thin) solid var(--color-accent);
      border-radius: var(--radius-sm);
      background: var(--color-surface);
      color: var(--color-accent);
      font-size: var(--text-2xl);
      line-height: 1;
      touch-action: manipulation;
    }

    button:hover:not(:disabled) {
      background: var(--color-accent-soft);
    }
    button:active:not(:disabled) {
      background: var(--color-accent);
      color: var(--color-surface);
    }
    button:disabled {
      cursor: default;
      opacity: 0.5;
    }
  }
</style>
