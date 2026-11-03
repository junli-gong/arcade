<script>
  let { id, title, answers } = $props();
</script>

<section aria-labelledby={id}>
  <h2 {id}>{title}</h2>
  <ol>
    {#each answers as answer (answer.number)}<li value={answer.number}>
        <strong>{answer.word}</strong>
      </li>{/each}
  </ol>
</section>

<style>
  ol {
    margin-block: var(--space-3);
  }
</style>
