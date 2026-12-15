<script>
  import AuthForm from '$lib/components/AuthForm.svelte';
  let { data, form } = $props();
</script>

<svelte:head><title>Register | Junli’s Arcade</title></svelte:head>
<AuthForm register {form} next={data.next} />
