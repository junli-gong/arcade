<script>
  import ActionForm from '$lib/components/ActionForm.svelte';
  let { form } = $props();
</script>

<svelte:head><title>Log out | Junli’s Arcade</title></svelte:head>
<h1>Log out</h1>
{#if form?.message}<p role="alert" class="problem">{form.message}</p>{/if}
<ActionForm
  >{#snippet children(pending)}<button class="button" disabled={pending}
      >{pending ? 'Logging out…' : 'Log out'}</button
    >{/snippet}</ActionForm
>
