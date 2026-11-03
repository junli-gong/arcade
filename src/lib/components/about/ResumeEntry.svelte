<script>
  let { entry, education = false, divided = false } = $props();
</script>

<section class="resume-entry" class:education class:divided aria-labelledby={`${entry.id}-title`}>
  <h3 class="entry-title" id={`${entry.id}-title`}>{entry.title}</h3>
  {#if education}
    <p class="entry-role"><strong>{entry.role}</strong></p>
  {:else}
    <h4 class="entry-role">{entry.role}</h4>
  {/if}
  <p class="muted entry-meta">{entry.meta}</p>
  {#if entry.platforms}
    <section class="entry-topic" aria-labelledby={`${entry.id}-focus-title`}>
      <h5 id={`${entry.id}-focus-title`}>Focus</h5>
      <p>{entry.topic}</p>
      <section aria-labelledby={`${entry.id}-platforms-title`}>
        <h6 id={`${entry.id}-platforms-title`}>Platforms</h6>
        <p>{entry.platforms}</p>
      </section>
    </section>
  {:else if entry.topic}
    <p class="entry-topic">{entry.topic}</p>
  {/if}
</section>

<style>
  .resume-entry {
    margin-top: var(--space-6);
  }
  .resume-entry p:last-child {
    margin-bottom: 0;
  }
  .entry-topic section,
  section.entry-topic {
    margin-top: var(--space-6);
    padding-left: var(--space-4);
    border-left: var(--line-bold) solid var(--color-line);
  }
  @media (min-width: 64rem) {
    .resume-entry {
      display: grid;
      grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.8fr) minmax(0, 1.05fr) minmax(0, 1fr);
      align-items: start;
      gap: var(--space-6);
    }
    .resume-entry.education {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr) minmax(0, 1.1fr);
    }
    .resume-entry.divided {
      padding-top: var(--space-6);
      border-top: var(--line-thin) solid var(--color-line);
    }
    .resume-entry > * {
      min-width: 0;
      margin: 0;
      overflow-wrap: anywhere;
    }
    .entry-title {
      font-size: var(--text-lg);
    }
    .entry-role {
      font-size: var(--text-base);
      line-height: 1.5;
    }
    .entry-meta,
    .entry-topic {
      font-size: var(--text-sm);
    }
    section.entry-topic {
      margin-top: 0;
      padding-left: 0;
      border-left: 0;
    }
    .entry-topic h5,
    .entry-topic h6 {
      margin-bottom: var(--space-1);
      color: var(--color-muted);
      font-size: var(--text-xs);
    }
    .entry-topic p {
      margin-bottom: 0;
    }
    .entry-topic section {
      margin-top: var(--space-2);
      padding-left: 0;
      border-left: 0;
    }
  }
</style>
