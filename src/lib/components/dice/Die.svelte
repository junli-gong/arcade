<script>
  let { face } = $props();
  const spots = {
    1: [[50, 50]],
    2: [
      [28, 28],
      [72, 72]
    ],
    3: [
      [28, 28],
      [50, 50],
      [72, 72]
    ],
    4: [
      [28, 28],
      [72, 28],
      [28, 72],
      [72, 72]
    ],
    5: [
      [28, 28],
      [72, 28],
      [50, 50],
      [28, 72],
      [72, 72]
    ],
    6: [
      [28, 26],
      [72, 26],
      [28, 50],
      [72, 50],
      [28, 74],
      [72, 74]
    ]
  };
</script>

<span class="die" role="img" aria-label={`Die showing ${face}`}>
  <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <rect x="3" y="3" width="94" height="94" rx="18" />
    {#each spots[face] ?? [] as [x, y]}
      <circle cx={x} cy={y} r="8" />
    {/each}
  </svg>
  <span class="number" aria-hidden="true">{face}</span>
</span>

<style>
  .die {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    gap: 0.15rem;
    width: 2.75rem;
    font-size: 0.8rem;
    font-weight: 800;
    color: var(--color-ink);
  }
  svg {
    width: 2.4rem;
    height: 2.4rem;
  }
  rect {
    fill: var(--color-paper);
    stroke: var(--color-accent);
    stroke-width: 6;
  }
  circle {
    fill: var(--color-accent);
  }
</style>
