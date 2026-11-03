<script>
  import Crossword from '$lib/components/crossword/Crossword.svelte';
</script>

<svelte:head>
  <title>Mini crossword | Junli’s Arcade</title>
  <meta
    name="description"
    content="Play a keyboard-friendly five-by-five web development crossword. Six clues, editable letters, and a solution you can reveal."
  />
</svelte:head>

<header class="page-heading">
  <h1>Mini crossword</h1>
  <p class="intro">A small puzzle about the things that build the web.</p>
</header>
<Crossword />
