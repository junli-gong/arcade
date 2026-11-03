<script>
  let { skills } = $props();
</script>

<ul class="skills">
  {#each skills as skill (skill)}<li><span class="badge">{skill}</span></li>{/each}
</ul>
<p class="language-note">Chinese (native) · English (fluent)</p>

<style>
  .skills {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
    margin: var(--space-4) 0 0;
    padding: 0;
    list-style: none;
  }
  li {
    margin-bottom: var(--space-2);
  }
  .language-note {
    margin-top: var(--space-4);
    margin-bottom: 0;
    color: var(--color-muted);
  }
</style>
