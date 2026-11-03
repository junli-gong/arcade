<script>
  import CrosswordBoard from './CrosswordBoard.svelte';
  import ClueList from './ClueList.svelte';
  import AnswerList from './AnswerList.svelte';
  import {
    cells,
    acrossClues,
    downClues,
    acrossAnswers,
    downAnswers
  } from '$lib/data/crossword.js';
  let letters = $state({});
  let revealed = $state(false);
  function setLetter(id, value) {
    letters[id] = value;
  }
  function clearLetters() {
    letters = {};
  }
</script>

<p>
  Click a white square or use Tab to move between squares, then type one letter. Shift + Tab moves
  back. Use Reveal solution whenever you need a hint; close it to return to your letters.
</p>
<section class="puzzle" aria-label="Web development crossword">
  <CrosswordBoard {cells} {letters} {revealed} onletter={setLetter} onclear={clearLetters} />
  <div class="clue-panel">
    <ClueList id="across-title" title="Across" clues={acrossClues} />
    <ClueList id="down-title" title="Down" clues={downClues} />
  </div>
  <details class="solution" bind:open={revealed}>
    <summary>Reveal solution</summary>
    <div class="solution-content">
      <p>
        The solution is shown on the board. Your letters are saved while this panel is open. Close
        the panel to keep playing.
      </p>
      <div class="answer-lists">
        <AnswerList id="across-answers-title" title="Across answers" answers={acrossAnswers} />
        <AnswerList id="down-answers-title" title="Down answers" answers={downAnswers} />
      </div>
    </div>
  </details>
</section>

<style>
  .puzzle {
    display: grid;
    align-items: start;
    gap: var(--space-8);
  }
  .solution {
    grid-column: 1 / -1;
    padding: var(--space-4);
    border: var(--line-thin) solid var(--color-line);
    border-radius: var(--radius-sm);
    background: var(--color-surface);
  }
  summary {
    min-height: var(--target-size);
    padding: var(--space-3) var(--space-2);
    color: var(--color-accent);
    font-weight: 600;
  }
  summary:hover {
    background: var(--color-accent-soft);
  }
  .solution-content {
    padding: var(--space-4) var(--space-2) 0;
  }
  .answer-lists {
    display: grid;
    gap: var(--space-4);
  }
  @media (min-width: 40rem) {
    .puzzle {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .answer-lists {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
</style>
