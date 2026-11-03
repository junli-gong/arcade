<script>
  let { score = 0, best = 0, lastGain = 0 } = $props();
</script>

<dl class="scores">
  <div class="score-card">
    <dt>Score</dt>
    <dd>{score.toLocaleString('en-US')}</dd>
    {#if lastGain > 0}
      <span class="gain" aria-hidden="true">+{lastGain}</span>
    {/if}
  </div>
  <div class="score-card">
    <dt>Best</dt>
    <dd>{best.toLocaleString('en-US')}</dd>
  </div>
</dl>

<style>
  .scores {
    display: flex;
    gap: var(--space-2);
    margin: 0;
    font-variant-numeric: tabular-nums;
  }

  .score-card {
    position: relative;
    min-width: 4.5rem;
    padding: var(--space-2) var(--space-3);
    border: var(--line-thin) solid var(--color-line);
    border-radius: var(--radius-sm);
    background: var(--color-surface);
  }

  dt {
    color: var(--color-muted);
    font-size: var(--text-xs);
    font-weight: 600;
  }

  dd {
    margin: 0;
    color: var(--color-accent);
    font-size: clamp(var(--text-base), 3.5vw, var(--text-xl));
    font-weight: 700;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }

  .gain {
    position: absolute;
    top: var(--space-2);
    right: var(--space-2);
    color: var(--color-accent);
    font-size: var(--text-xs);
    font-weight: 600;
  }

  @media (min-width: 40rem) {
    .score-card {
      min-width: 6.25rem;
      padding-inline: var(--space-4);
    }
  }
</style>
