<script>
  let { publications } = $props();
</script>

<p class="muted">
  A selection from my research in multimodal perception, embodied AI, and federated learning.
</p>
<ul class="publication-list">
  {#each publications as publication (publication.title)}
    <li>
      <div class="publication-entry">
        <strong>{publication.title}</strong><span>{publication.meta}</span>
      </div>
    </li>
  {/each}
</ul>
<a class="button button--secondary" href="https://scholar.google.com/citations?user=ivUsbMMAAAAJ"
  >View Google Scholar <span aria-hidden="true">↗</span></a
>

<style>
  .publication-list {
    max-width: var(--reading-width);
    margin-block: var(--space-6);
  }
  li {
    margin-bottom: var(--space-4);
  }
  .publication-entry span {
    color: var(--color-muted);
  }
  @media (min-width: 64rem) {
    .publication-list {
      max-width: none;
    }
    .publication-entry {
      display: grid;
      grid-template-columns: minmax(0, 2.2fr) minmax(0, 1fr);
      align-items: start;
      gap: var(--space-6);
    }
  }
</style>
