<script>
  let { id, title, children } = $props();
</script>

<section class="about-card" aria-labelledby={id}>
  <h2 {id}>{title}</h2>
  {@render children()}
</section>

<style>
  .about-card {
    width: 100%;
    min-width: 0;
    padding: var(--space-6);
    border: var(--line-thin) solid var(--color-line);
    border-radius: var(--radius-lg);
    background: var(--color-surface);
  }
</style>
