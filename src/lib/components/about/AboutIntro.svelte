<script>
  import avatar from '$lib/assets/avatar.svg';
</script>

<section class="about-intro" aria-labelledby="about-title">
  <div>
    <h1 id="about-title">Hi, I’m Junli Gong.</h1>
    <p class="intro">
      I’m a computer science master’s student at Northeastern University in Seattle, working on
      efficient, scalable AI systems.
    </p>
    <p>
      My research focuses on multimodal and mixture-of-experts models, LLM inference,
      communication-aware distributed inference, and hardware-aware acceleration.
    </p>
    <p class="muted">
      Junli’s Arcade is my CS 5610 web development portfolio: a small space for games, thoughtful
      interfaces, and learning by building.
    </p>
  </div>
  <figure>
    <img
      src={avatar}
      alt="Illustrated avatar for Junli with a smiling face and a JUNLI name badge"
      width="400"
      height="400"
    />
  </figure>
</section>

<style>
  .about-intro {
    display: grid;
    align-items: center;
    gap: var(--space-8);
    margin-bottom: var(--space-12);
  }
  figure {
    width: 100%;
    max-width: 20rem;
    margin: 0;
  }
  img {
    border-radius: var(--radius-lg);
  }
  @media (min-width: 40rem) {
    .about-intro {
      grid-template-columns: 1.5fr 1fr;
    }
    figure {
      justify-self: end;
    }
  }
</style>
