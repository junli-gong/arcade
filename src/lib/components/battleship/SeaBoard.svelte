<script>
  import { onMount } from 'svelte';
  import { isValidShot } from '@junli-gong/arcade-core';
  let { board, title, interactive = false, pending = false, own = false } = $props();
  const columns = 'ABCDEFGHIJ'.split('');
  const marks = { water: '', ship: '▰', miss: '•', hit: '×', sunk: '#' };
  let hydrated = $state(false),
    cursor = $state(0);
  onMount(() => {
    hydrated = true;
  });
  let positions = $derived.by(() => {
    const map = new Map();
    for (const ship of board.ships) {
      for (const cell of ship.cells ?? []) map.set(cell.y * 10 + cell.x, ship);
    }
    return map;
  });

  function navigate(event, index) {
    const x = index % 10,
      y = Math.floor(index / 10);
    const keys = {
      ArrowLeft: y * 10 + Math.max(0, x - 1),
      ArrowRight: y * 10 + Math.min(9, x + 1),
      ArrowUp: Math.max(0, y - 1) * 10 + x,
      ArrowDown: Math.min(9, y + 1) * 10 + x,
      Home: y * 10,
      End: y * 10 + 9
    };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    cursor = keys[event.key];
    event.currentTarget
      .closest('table')
      .querySelector('[data-square="' + cursor + '"]')
      .focus();
  }
</script>

<section class="sea" class:own>
  <h2>{title}</h2>
  <table>
    <caption class="visually-hidden">{title}. Columns A to J, rows 1 to 10.</caption>
    <thead
      ><tr
        ><td></td>{#each columns as col}<th scope="col">{col}</th>{/each}</tr
      ></thead
    >
    <tbody>
      {#each board.shots as row, y}
        <tr
          ><th scope="row">{y + 1}</th>
          {#each row as shot, x}
            {@const index = y * 10 + x}
            {@const ship = positions.get(index)}
            {@const kind = ship?.sunk ? 'sunk' : shot || (ship ? 'ship' : 'water')}
            {@const label =
              columns[x] +
              (y + 1) +
              ', ' +
              (ship ? ship.name + ', ' : '') +
              (kind === 'water' ? 'untried' : kind)}
            <td class={'square ' + kind}>
              {#if interactive}
                {@const available = isValidShot(board, x, y)}
                <button
                  type={available ? 'submit' : 'button'}
                  name="cell"
                  value={x + ',' + y}
                  data-square={index}
                  tabindex={hydrated && cursor !== index ? -1 : 0}
                  aria-label={label}
                  aria-disabled={!available || pending}
                  onfocus={() => (cursor = index)}
                  onkeydown={(e) => navigate(e, index)}
                  onclick={(e) => {
                    if (!available || pending) e.preventDefault();
                  }}
                >
                  <span aria-hidden="true">{marks[kind]}</span>
                </button>
              {:else}
                <span class="mark" aria-hidden="true">{marks[kind]}</span><span
                  class="visually-hidden">{label}</span
                >
              {/if}
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
  <ul class="fleet" aria-label={title + ' ship status'}>
    {#each board.ships as ship (ship.name)}
      <li class:sunk={ship.sunk}>
        <span>{ship.name}</span><span>{ship.sunk ? 'Sunk' : 'Afloat'}</span>
      </li>
    {/each}
  </ul>
</section>

<style>
  .sea {
    min-width: 0;
    max-width: 34rem;
    width: 100%;
    margin-inline: auto;
    padding: clamp(0.5rem, 2.1vw, 1.25rem);
    background: var(--color-surface);
    border: 1px solid var(--color-line);
    border-top: 4px solid #245744;
    border-radius: var(--radius-lg);
  }
  .sea.own {
    border-top-color: #486678;
  }
  h2 {
    font-size: var(--text-xl);
    margin: 0 0 0.6rem;
    overflow-wrap: anywhere;
  }
  table {
    width: 100%;
    table-layout: fixed;
    border-spacing: 0;
    font-family: var(--font-mono);
  }
  thead td,
  th[scope='row'] {
    width: 1.2rem;
  }
  th {
    color: var(--color-muted);
    font-size: 0.72rem;
    font-weight: 600;
  }
  th[scope='col'] {
    padding-bottom: 0.2rem;
  }
  .square {
    padding: 0;
    border: 1px solid var(--color-surface);
    background: #e3ede8;
    border-radius: 3px;
  }
  .own .square.water {
    background: #e5eced;
  }
  .square.ship {
    background: #c2d5d9;
    color: #233e4a;
  }
  .square.hit {
    background: #f4d2ae;
    color: #71380e;
  }
  .square.sunk {
    background: #475750;
    color: white;
  }
  .square.miss {
    color: #365369;
    background: #dce7ee;
  }
  button,
  .mark {
    display: grid;
    place-items: center;
    width: 100%;
    aspect-ratio: 1;
    padding: 0;
    border: 0;
    border-radius: 2px;
    background: transparent;
    color: inherit;
    font: 700 clamp(0.85rem, 2vw, 1.35rem)/1 var(--font-mono);
  }
  button[aria-disabled='true'] {
    cursor: default;
  }
  button:focus-visible,
  button[aria-disabled='false']:hover {
    position: relative;
    outline: 3px solid #144535;
    outline-offset: -3px;
    background: #c7decd;
    color: #173b2b;
  }
  .fleet {
    list-style: none;
    padding: 0;
    margin: 1rem 0 0;
    font-size: 0.8rem;
  }
  li {
    display: flex;
    justify-content: space-between;
    padding: 0.15rem 0;
    border-top: 1px solid var(--color-line);
  }
  li span:first-child {
    text-transform: capitalize;
  }
  li span + span {
    color: var(--color-muted);
  }
  li.sunk {
    font-weight: 700;
  }
</style>
