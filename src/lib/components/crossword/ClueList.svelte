<script>
  let { id, title, clues } = $props();
</script>

<section aria-labelledby={id}>
  <h2 {id}>{title}</h2>
  <ol>
    {#each clues as clue (clue.number)}
      <li value={clue.number}>
        {clue.text}{#if clue.code}<code>{clue.code}</code>{clue.after}{/if}
        <span>({clue.length})</span>
      </li>
    {/each}
  </ol>
</section>

<style>
  ol {
    margin: var(--space-4) 0 var(--space-8);
    padding-left: var(--space-6);
  }
  li {
    padding-left: var(--space-2);
    margin-bottom: var(--space-4);
  }
  li::marker {
    color: var(--color-accent);
    font-family: var(--font-mono);
    font-weight: 700;
  }
  span {
    color: var(--color-muted);
    font-family: var(--font-mono);
    font-size: var(--text-sm);
    white-space: nowrap;
  }
</style>
