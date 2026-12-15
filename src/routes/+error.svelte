<script>
  import { page } from '$app/state';
  import { resolve } from '$app/paths';
</script>

<svelte:head><title>Game unavailable | Junli’s Arcade</title></svelte:head>
<h1>{page.status === 404 ? 'Page not found' : 'Unable to open this page'}</h1>
<p role="alert">{page.error?.message}</p>
<div class="actions">
  {#if page.status === 401}
    <a class="button" href={resolve('login')}>Log in</a>
  {:else}
    <a class="button" data-sveltekit-reload href={page.url.pathname}>Try again</a>
  {/if}

  <a href={resolve('games/battleship')}>Battleship lobby</a>
</div>
