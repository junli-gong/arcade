<script>
  let { contact } = $props();
</script>

<a class="contact-link" href={contact.href}>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    aria-hidden="true"
    focusable="false"
  >
    {#if contact.icon === 'email'}
      <rect x="4" y="7" width="24" height="18" rx="3" /><path d="m5 9 11 9L27 9" />
    {:else if contact.icon === 'code'}
      <rect x="3" y="4" width="26" height="24" rx="4" /><path
        d="m12 11-5 5 5 5m8-10 5 5-5 5m-3-12-2 18"
      />
    {:else if contact.icon === 'globe'}
      <circle cx="16" cy="16" r="12" /><ellipse cx="16" cy="16" rx="5" ry="12" /><path
        d="M4 16h24M7 8h18M7 24h18"
      />
    {:else}
      <path d="m3 12 13-7 13 7-13 7-13-7Zm5 3v8c5 4 11 4 16 0v-8m5-3v12" />
    {/if}
  </svg>
  <span><strong>{contact.label}</strong><small>{contact.detail}</small></span>
</a>

<style>
  .contact-link {
    display: flex;
    align-items: center;
    gap: var(--space-4);
    min-height: var(--target-size);
    padding: var(--space-6);
    border: var(--line-thin) solid var(--color-line);
    border-radius: var(--radius-lg);
    background: var(--color-surface);
    color: var(--color-ink);
    text-decoration: none;
    overflow-wrap: anywhere;
  }
  .contact-link:hover {
    border-color: var(--color-accent);
    background: var(--color-accent-soft);
  }
  svg {
    flex: 0 0 var(--space-8);
    width: var(--space-8);
    height: var(--space-8);
    color: var(--color-accent);
  }
  strong,
  small {
    display: block;
  }
  small {
    color: var(--color-muted);
    font-size: var(--text-sm);
  }
</style>
