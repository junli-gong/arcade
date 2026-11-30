<script>
  import { enhance } from '$app/forms';
  let { action = undefined, children } = $props();
  let pending = $state(false);

  function submitting({ cancel }) {
    if (pending) {
      cancel();
      return;
    }
    pending = true;
    return async ({ update }) => {
      try {
        await update();
      } finally {
        pending = false;
      }
    };
  }
</script>

<form method="POST" {action} use:enhance={submitting} aria-busy={pending}>
  {@render children(pending)}
</form>
