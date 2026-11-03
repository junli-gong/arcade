<script>
  import ContactLink from '$lib/components/contact/ContactLink.svelte';
  import ContactNote from '$lib/components/contact/ContactNote.svelte';
  import { contacts } from '$lib/data/contacts.js';
</script>

<svelte:head>
  <title>Contact | Junli’s Arcade</title>
  <meta
    name="description"
    content="Contact Junli Gong by email, and explore his GitHub, personal website, and Google Scholar profile."
  />
</svelte:head>

<header class="page-heading">
  <h1>Let’s connect.</h1>
  <p class="intro">
    Interested in efficient AI systems, multimodal research, or a small creative project? Let’s
    talk.
  </p>
</header>
<div class="contact-layout">
  <section aria-labelledby="contact-links-title">
    <h2 id="contact-links-title">Find me online</h2>
    <p class="muted">
      For research collaborations, AI systems projects, or a conversation about something worth
      building.
    </p>
    <ul>
      {#each contacts as contact (contact.href)}<li><ContactLink {contact} /></li>{/each}
    </ul>
  </section>
  <ContactNote />
</div>

<style>
  .contact-layout {
    display: grid;
    align-items: start;
    gap: var(--space-8);
  }
  ul {
    display: grid;
    gap: var(--space-4);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  @media (min-width: 40rem) {
    .contact-layout {
      grid-template-columns: 1.4fr 1fr;
    }
  }
</style>
