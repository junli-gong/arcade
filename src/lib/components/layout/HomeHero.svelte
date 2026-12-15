<script>
  import { resolve } from '$app/paths';
  import arcadeBoard from '#lib/assets/arcade-board.svg';
</script>

<section class="hero" aria-labelledby="hero-title">
  <div>
    <h1 id="hero-title">Small games.<br /><em>Good breaks.</em></h1>
    <p class="intro">
      I’m Junli Gong, a computer science master’s student at Northeastern University. Challenge a
      friends to live Liar’s Dice, challenge one friend to Battleship, or play 2048 and the web
      development crossword.
    </p>
    <div class="hero-actions">
      <a class="button" href={resolve('games/liars-dice')}
        >Play Liar’s Dice <span aria-hidden="true">↗</span></a
      >

      <a class="button button--secondary" href={resolve('games/battleship')}
        >Play Battleship <span aria-hidden="true">↗</span></a
      >

      <a class="button button--secondary" href={resolve('2048')}
        >Play 2048 <span aria-hidden="true">↗</span></a
      >

      <a class="button button--secondary" href={resolve('game')}>
        Play the mini crossword
        <span aria-hidden="true">↗</span>
      </a>
    </div>
  </div>
  <figure>
    <img
      src={arcadeBoard}
      alt="Illustration of a five-by-five crossword with intersecting web development words"
      width="520"
      height="460"
    />
  </figure>
</section>

<style>
  .hero {
    display: grid;
    align-items: center;
    gap: var(--space-8);
    padding-bottom: var(--space-12);
  }
  h1 {
    max-width: 11ch;
  }
  em {
    color: var(--color-accent);
    font-style: normal;
    font-weight: inherit;
  }
  .intro {
    max-width: 38ch;
    margin-block: var(--space-6);
  }
  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
  }
  figure {
    margin: 0;
  }
  img {
    width: 100%;
  }
  @media (min-width: 40rem) {
    .hero {
      grid-template-columns: 1.1fr 1fr;
    }
  }
</style>
