<script>
  import { goto } from '$app/navigation';
  let { href, label } = $props();
  let pending = $state(false);
  async function refresh(event) {
    event.preventDefault();
    if (pending) return;
    pending = true;
    try {
      await goto(href, {
        invalidateAll: true,
        replaceState: true,
        noScroll: true,
        keepFocus: true
      });
    } finally {
      pending = false;
    }
  }
</script>

<form action={href} method="GET" onsubmit={refresh} aria-busy={pending}>
  <button class="button button--secondary" disabled={pending}
    >{pending ? 'Refreshing…' : label}</button
  >
</form>
