<script>
  import CrosswordCell from './CrosswordCell.svelte';
  let { cells, letters, revealed, onletter, onclear } = $props();
</script>

<section class="board-panel" aria-labelledby="board-title">
  <h2 id="board-title">Your puzzle</h2>
  <form autocomplete="off" onsubmit={(event) => event.preventDefault()} onreset={onclear}>
    <div class="crossword-grid">
      {#each cells as cell, index (cell?.id ?? `block-${index}`)}
        <CrosswordCell {cell} value={cell ? (letters[cell.id] ?? '') : ''} {revealed} {onletter} />
      {/each}
    </div>
    <div class="board-actions">
      <button class="button button--secondary" type="reset">Clear letters</button>
    </div>
  </form>
</section>

<style>
  .board-panel {
    padding: var(--space-3);
    border: var(--line-thin) solid var(--color-line);
    border-radius: var(--radius-lg);
    background: var(--color-surface);
  }
  h2 {
    padding: var(--space-2);
    font-family: var(--font-mono);
    font-size: var(--text-sm);
    font-weight: 600;
    letter-spacing: 0.03em;
  }
  form {
    margin: 0;
  }
  .crossword-grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(var(--target-size), 1fr));
    gap: var(--line-bold);
    width: 100%;
    max-width: 22.5rem;
    margin-inline: auto;
    padding: var(--space-2);
    border: var(--line-bold) solid var(--color-block);
    border-radius: var(--radius-sm);
    background: var(--color-block);
  }
  .board-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: var(--space-3);
    margin-top: var(--space-4);
  }
  button {
    padding: var(--space-2) var(--space-4);
    font-size: var(--text-sm);
  }
  @media (min-width: 40rem) {
    .board-panel {
      padding: var(--space-4);
    }
  }
</style>
