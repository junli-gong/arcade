<script>
  import AuthForm from '#lib/components/AuthForm.svelte';
  let { data, form } = $props();
</script>

<svelte:head><title>Log in | Junli’s Arcade</title></svelte:head>
<AuthForm {form} registered={data.registered} githubEnabled={data.githubEnabled} next={data.next} />
