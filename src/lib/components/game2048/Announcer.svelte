<script>
  let { message = '' } = $props();
</script>

<p class="visually-hidden" role="status" aria-live="polite" aria-atomic="true">{message}</p>
