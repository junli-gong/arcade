<script>
  import { resolve } from '$app/paths';
  import ActionForm from './ActionForm.svelte';
  let {
    register = false,
    form = null,
    registered = false,
    githubEnabled = false,
    next = '/games/battleship'
  } = $props();
  let nextQuery = $derived('?next=' + encodeURIComponent(next));
</script>

<div class="auth-panel">
  <h1>{register ? 'Register' : 'Log in'}</h1>
  <p>
    {register
      ? 'Choose the name other players will see in the arcade.'
      : 'Log in to join a game or take your turn.'}
  </p>
  {#if registered}<p class="notice" role="status">Your account is ready. Log in to play.</p>{/if}
  {#if form?.message}<p class="problem" role="alert">{form.message}</p>{/if}
  <ActionForm>
    {#snippet children(pending)}
      {#if register}
        <label for="username">Username</label>
        <input
          id="username"
          name="username"
          autocomplete="username"
          required
          minlength="2"
          maxlength="24"
          aria-describedby="name-help"
          value={form?.username ?? ''}
        />
        <p class="hint" id="name-help">
          2–24 letters, digits, underscores or hyphens. Start with a letter or digit.
        </p>
      {/if}
      <label for="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        autocomplete="email"
        required
        maxlength="254"
        value={form?.email ?? ''}
      />
      <label for="password">Password</label>
      <input
        id="password"
        name="password"
        type="password"
        autocomplete={register ? 'new-password' : 'current-password'}
        required
        minlength={register ? 8 : undefined}
        aria-describedby={register ? 'password-help' : undefined}
      />
      {#if register}<p class="hint" id="password-help">
          At least 8 characters, up to 72 bytes.
        </p>{/if}
      <button class="button" disabled={pending}
        >{pending
          ? register
            ? 'Creating account…'
            : 'Logging in…'
          : register
            ? 'Create account'
            : 'Log in'}</button
      >
    {/snippet}
  </ActionForm>
  {#if !register && githubEnabled}
    <a class="github" href={resolve('login/github') + nextQuery}>Log in with GitHub</a>
  {/if}

  {#if register}
    <a href={resolve('login') + nextQuery}>Already registered? Log in</a>
  {:else}
    <a href={resolve('register') + nextQuery}>Create an account</a>
  {/if}
</div>

<style>
  .auth-panel {
    max-width: 29rem;
    margin-inline: auto;
    padding: clamp(1rem, 4vw, 2.5rem);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-lg);
    background: var(--color-surface);
  }
  .auth-panel h1 {
    font-size: var(--text-3xl);
  }
  label {
    display: block;
    font-weight: 650;
    margin-top: 1rem;
  }
  input {
    width: 100%;
    margin-top: 0.25rem;
    padding: 0.55rem 0.75rem;
    border: 1px solid var(--color-muted);
    border-radius: var(--radius-sm);
    background: var(--color-paper);
    color: var(--color-ink);
  }
  .hint {
    font-size: var(--text-sm);
    color: var(--color-muted);
    margin-top: 0.35rem;
  }
  button {
    margin: 1.5rem 0 1rem;
  }
  .github {
    display: inline-block;
    margin: 0 0 1rem;
  }
</style>
