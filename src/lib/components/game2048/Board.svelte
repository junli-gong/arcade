<script>
  import Tile from './Tile.svelte';

  let { tiles = [], onmove, disabled = false } = $props();

  const cells = Array.from({ length: 16 }, (_, index) => index);
  let pointerStart = null;
  let description = $derived.by(() => {
    const values = Array.from({ length: 4 }, () => Array(4).fill('empty'));
    for (const tile of tiles) values[tile.row][tile.col] = String(tile.value);
    return `2048 game board. ${values.map((row, index) => `Row ${index + 1}: ${row.join(', ')}.`).join(' ')}`;
  });

  function startSwipe(event) {
    if (disabled || event.pointerType !== 'touch' || !event.isPrimary) return;
    pointerStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function endSwipe(event) {
    if (!pointerStart || event.pointerId !== pointerStart.id) return;
    const dx = event.clientX - pointerStart.x;
    const dy = event.clientY - pointerStart.y;
    pointerStart = null;
    if (disabled || Math.max(Math.abs(dx), Math.abs(dy)) < 30) return;
    onmove?.(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up');
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex (The board is a focus target for the page's arrow-key controls.) -->
<div
  class="board"
  class:disabled
  role="group"
  aria-label={description}
  tabindex="0"
  onpointerdown={startSwipe}
  onpointerup={endSwipe}
  onpointercancel={() => {
    pointerStart = null;
  }}
>
  <div class="empty-cells" aria-hidden="true">
    {#each cells as cell (cell)}
      <div class="empty-cell"></div>
    {/each}
  </div>
  {#each tiles as tile (tile.id)}
    <Tile {tile} />
  {/each}
</div>

<style>
  .board {
    --board-gap: clamp(0.375rem, 1.8vw, 0.75rem);
    --cell-size: calc((100% - 5 * var(--board-gap)) / 4);
    position: relative;
    width: min(100%, 30rem);
    aspect-ratio: 1;
    padding: var(--board-gap);
    border-radius: var(--radius-lg);
    background: var(--board-background, #adc3b2);
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
  }

  .empty-cells {
    display: grid;
    grid-template: repeat(4, minmax(0, 1fr)) / repeat(4, minmax(0, 1fr));
    gap: var(--board-gap);
    height: 100%;
  }

  .empty-cell {
    border-radius: var(--radius-sm);
    background: var(--board-empty, #c5d5c7);
  }

  .board.disabled {
    cursor: default;
  }
</style>
