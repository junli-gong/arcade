<script>
  import { prefersReducedMotion } from 'svelte/motion';
  import { scale } from 'svelte/transition';

  let { tile } = $props();
  let colorKey = $derived(tile.value > 2048 ? 'super' : tile.value);
  let digits = $derived(String(tile.value).length);
</script>

<div
  class="tile"
  style:--row={tile.row}
  style:--col={tile.col}
  style:--tile-background={`var(--tile-${colorKey})`}
  style:--tile-foreground={`var(--tile-ink-${colorKey})`}
  aria-hidden="true"
>
  <div
    class="tile-face"
    class:long={digits >= 4}
    class:extra-long={digits >= 5}
    in:scale|global={{ start: 0.72, duration: prefersReducedMotion.current ? 0 : 140 }}
  >
    <span class:merged={tile.merged}>{tile.value}</span>
  </div>
</div>

<style>
  .tile {
    position: absolute;
    top: var(--board-gap);
    left: var(--board-gap);
    width: var(--cell-size);
    height: var(--cell-size);
    transform: translate(
      calc(var(--col) * (100% + var(--board-gap))),
      calc(var(--row) * (100% + var(--board-gap)))
    );
    transition: transform 140ms ease-out;
    pointer-events: none;
  }

  .tile-face {
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    overflow: hidden;
    border-radius: var(--radius-sm);
    background: var(--tile-background);
    color: var(--tile-foreground);
    font-size: clamp(1.625rem, 6.5vw, 3.25rem);
    font-weight: 750;
    line-height: 1;
    letter-spacing: -0.055em;
    font-variant-numeric: tabular-nums;
  }

  .tile-face.long {
    font-size: clamp(1.125rem, 4.5vw, 2.25rem);
  }
  .tile-face.extra-long {
    font-size: clamp(0.875rem, 3.7vw, 1.75rem);
  }
  .merged {
    animation: merge-pop 180ms ease-out;
  }

  @keyframes merge-pop {
    50% {
      transform: scale(1.13);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .tile {
      transition: none;
    }
    .merged {
      animation: none;
    }
  }
</style>
