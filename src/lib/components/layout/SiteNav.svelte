<script>
  import { page } from '$app/state';
  import { resolve } from '$app/paths';

  const links = [
    { path: '/', label: 'Home' },
    { path: '/game', label: 'Crossword' },
    { path: '/2048', label: '2048' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' }
  ];
  let currentRoute = $derived(page.route.id);
</script>

<nav aria-label="Main navigation">
  <ul>
    {#each links as link (link.path)}
      <li>
        <a
          href={resolve(link.path)}
          class:current={currentRoute === link.path}
          aria-current={currentRoute === link.path ? 'page' : undefined}>{link.label}</a
        >
      </li>
    {/each}
  </ul>
</nav>

<style>
  ul {
    position: fixed;
    inset: auto 0 0;
    display: flex;
    align-items: stretch;
    min-height: var(--nav-height);
    margin: 0;
    padding: var(--space-2) var(--space-2) calc(var(--space-2) + env(safe-area-inset-bottom));
    list-style: none;
    background: var(--color-surface);
    border-top: var(--line-thin) solid var(--color-line);
  }
  li {
    flex: 1 1 0;
    min-width: 0;
  }
  a {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: var(--target-size);
    min-height: var(--target-size);
    height: 100%;
    padding: var(--space-2) var(--space-1);
    border-radius: var(--radius-sm);
    font-size: var(--text-nav);
    font-weight: 600;
    color: var(--color-muted);
    text-decoration: none;
  }
  a:hover,
  a.current {
    background: var(--color-accent-soft);
    color: var(--color-accent);
  }
  a.current {
    text-decoration: underline;
    text-decoration-thickness: var(--line-bold);
  }
  @media (min-width: 40rem) {
    a {
      font-size: var(--text-sm);
    }
  }
  @media (min-width: 52rem) {
    ul {
      position: static;
      min-height: auto;
      gap: var(--space-1);
      padding: 0;
      border: 0;
      background: transparent;
    }
    a {
      padding-inline: var(--space-3);
    }
  }
</style>
