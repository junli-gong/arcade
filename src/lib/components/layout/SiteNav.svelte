<script>
  import { page } from '$app/state';
  import { resolve } from '$app/paths';

  let { user, authUnavailable } = $props();
  let loggingOut = $state(false);
  const links = [
    { path: '/', label: 'Home' },
    { path: '/game', label: 'Crossword' },
    { path: '/2048', label: '2048' },
    { path: '/games/battleship', label: 'Battleship' },
    { path: '/games/liars-dice', label: 'Liar’s Dice' },
    { path: '/high-score', label: 'High Scores' },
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
          class:current={currentRoute === link.path ||
            (link.label === 'Battleship' && currentRoute?.startsWith('/games/battleship/')) ||
            (link.label === 'Liar’s Dice' && currentRoute?.startsWith('/games/liars-dice/'))}
          aria-current={currentRoute === link.path ? 'page' : undefined}>{link.label}</a
        >
      </li>
    {/each}
  </ul>
  <div class="account">
    {#if authUnavailable}<span role="status">Account unavailable</span>
    {:else if user}
      <span class="username" title={user.username}>{user.username}</span>
      <form method="POST" action={resolve('/logout')} onsubmit={() => (loggingOut = true)}>
        <button disabled={loggingOut}>{loggingOut ? 'Logging out…' : 'Log out'}</button>
      </form>
    {:else}
      <a href={resolve('/login')} aria-current={currentRoute === '/login' ? 'page' : undefined}
        >Log in</a
      >
      <a
        href={resolve('/register')}
        aria-current={currentRoute === '/register' ? 'page' : undefined}>Register</a
      >
    {/if}
  </div>
</nav>

<style>
  nav,
  .account {
    display: flex;
    align-items: center;
    min-width: 0;
  }
  .account {
    gap: 0.5rem;
    font-size: var(--text-sm);
  }
  .account a,
  .account button {
    min-width: 0;
    padding: 0.25rem;
    min-height: var(--target-size);
    font: inherit;
    color: var(--color-accent);
    background: transparent;
    border: 0;
    text-decoration: underline;
  }
  .username {
    display: block;
    max-width: clamp(4rem, 10vw, 9rem);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-weight: 650;
  }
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
    overflow-x: auto;
    scroll-snap-type: x proximity;
  }
  li {
    flex: 0 0 auto;
    min-width: 0;
    scroll-snap-align: start;
  }
  a {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 0;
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
  @media (min-width: 64rem) {
    nav {
      gap: 1rem;
    }
    .account {
      border-left: 1px solid var(--color-line);
      padding-left: 1rem;
    }
    ul {
      position: static;
      min-height: auto;
      gap: var(--space-1);
      padding: 0;
      border: 0;
      background: transparent;
      overflow: visible;
    }
    a {
      padding-inline: var(--space-3);
    }
  }
</style>
