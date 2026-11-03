<script>
  import { resolve } from '$app/paths';
</script>

<footer>
  <div class="footer-inner">
    <p>© 2026 Junli’s Arcade. A little room to play.</p>
    <a href={resolve('/contact')}>Let’s connect <span aria-hidden="true">↗</span></a>
  </div>
</footer>

<style>
  footer {
    border-top: var(--line-thin) solid var(--color-line);
  }
  .footer-inner {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    width: min(100%, var(--content-width));
    margin-inline: auto;
    gap: var(--space-4);
    padding: var(--space-6) var(--space-4);
    color: var(--color-muted);
    font-size: var(--text-sm);
  }
  p {
    margin: 0;
  }
  a {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    min-height: var(--target-size);
    padding-inline: var(--space-2);
  }
  @media (min-width: 40rem) {
    .footer-inner {
      padding-inline: var(--space-8);
    }
  }
</style>
