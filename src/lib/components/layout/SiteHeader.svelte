<script>
  import { resolve } from '$app/paths';
  import arcadeIcon from '$lib/assets/arcade.svg';
  import SiteNav from './SiteNav.svelte';
  let { user, authUnavailable } = $props();
</script>

<header>
  <div class="header-inner">
    <a class="brand" href={resolve('/')}>
      <img src={arcadeIcon} alt="" width="40" height="40" />
      <span>Junli’s Arcade</span>
    </a>
    <SiteNav {user} {authUnavailable} />
  </div>
</header>

<style>
  header {
    position: sticky;
    top: 0;
    z-index: 20;
    background: var(--color-paper);
    border-bottom: var(--line-thin) solid var(--color-line);
  }
  .header-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: min(100%, var(--content-width));
    min-height: var(--nav-height);
    margin-inline: auto;
    padding-inline: var(--space-4);
    gap: var(--space-4);
  }
  .brand {
    display: flex;
    align-items: center;
    min-height: var(--target-size);
    gap: var(--space-3);
    font-weight: 700;
    color: var(--color-ink);
    text-decoration: none;
    letter-spacing: -0.025em;
  }
  .brand img {
    width: var(--space-8);
    height: var(--space-8);
  }
  @media (min-width: 40rem) {
    .header-inner {
      padding-inline: var(--space-8);
    }
  }
</style>
