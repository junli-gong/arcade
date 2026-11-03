<script>
  import '$lib/styles/global.css';
  import arcadeIcon from '$lib/assets/arcade.svg';
  import SiteHeader from '$lib/components/layout/SiteHeader.svelte';
  import SiteFooter from '$lib/components/layout/SiteFooter.svelte';
  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={arcadeIcon} type="image/svg+xml" />
  <meta name="theme-color" content="#174f41" />
</svelte:head>

<a class="skip-link" href="#main-content">Skip to main content</a>
<SiteHeader />
<main class="page" id="main-content" tabindex="-1">
  {@render children()}
</main>
<SiteFooter />
