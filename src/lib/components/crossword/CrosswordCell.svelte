<script>
  let { cell, value, revealed, onletter } = $props();
</script>

{#if cell}
  <label class="cell" data-num={cell.number ?? undefined} for={cell.id}>
    <span class="visually-hidden">{cell.label}</span>
    <input
      id={cell.id}
      type="text"
      maxlength="1"
      autocapitalize="characters"
      spellcheck="false"
      value={revealed ? cell.answer : value}
      readonly={revealed}
      oninput={(event) => onletter(cell.id, event.currentTarget.value)}
    />
  </label>
{:else}
  <span class="cell cell--block" aria-hidden="true"></span>
{/if}

<style>
  .cell {
    position: relative;
    display: block;
    min-width: 0;
    aspect-ratio: 1;
    background: var(--color-surface);
  }
  .cell--block {
    background: var(--color-block);
  }
  .cell[data-num]::before {
    content: attr(data-num);
    position: absolute;
    z-index: 2;
    top: var(--line-bold);
    left: var(--space-1);
    color: var(--color-ink);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    line-height: 1;
    pointer-events: none;
  }
  input {
    display: block;
    width: 100%;
    height: 100%;
    min-width: 0;
    padding: var(--space-2) 0 0;
    border: 0;
    border-radius: 0;
    background: transparent;
    color: var(--color-ink);
    font-family: var(--font-body);
    font-size: clamp(var(--text-lg), 4vw, var(--text-2xl));
    font-weight: 600;
    text-align: center;
    text-transform: uppercase;
    caret-color: var(--color-accent);
    scroll-margin-block: calc(var(--nav-height) + var(--space-6));
  }
  input[readonly] {
    background: var(--color-accent-soft);
    color: var(--color-accent);
  }
  .cell:focus-within {
    z-index: 3;
    background: var(--color-accent-soft);
  }
  input:focus-visible {
    outline: var(--focus-width) solid var(--color-accent);
    outline-offset: calc(-1 * var(--focus-width));
  }
</style>
