# Junli’s Arcade — Project 2

A Svelte 5 / SvelteKit arcade with 2048 and the four migrated Project 1 pages. The warm neutrals, forest-green tokens, SVG artwork, full-width résumé sections, and crossword content carry forward from Project 1.

## Run

Node 22.12 or newer is required (CI uses Node 24).

After the logic package is published:

```sh
npm install
npm run dev
```

Before publication, with the sibling `../arcade-core` checkout available:

```sh
node scripts/bootstrap-local.mjs
npm run dev
```

The local bootstrap packs and temporarily installs the sibling package. It does not change the registry version declared in `package.json`, and CI never uses it. A public npm release and a clean registry install are still required before submission. Generate and commit `package-lock.json` with `npm install` after publication.

## Routes

| Route       | Purpose                                                |
| ----------- | ------------------------------------------------------ |
| `/`         | Home, with links to both games                         |
| `/game/`    | Editable mini crossword, clear and reveal              |
| `/2048/`    | 2048 with keyboard, mobile controls and touch swipes   |
| `/about/`   | Education, research, industry, skills and publications |
| `/contact/` | Email and professional profiles                        |

## 2048 behavior

- All movement, spawning and move detection come from `@junli-gong/arcade-core`.
- Add the values of `move()` results marked `merged` before calling `spawn()`; cumulative score and best remain app state.
- Invalid moves change nothing. A new game starts with two tiles and retains the best score.
- Reach 2048 to see Keep playing / New game. No legal moves means game over.
- Keyed tile IDs preserve sliding identity; CSS transforms animate moves, and Svelte scales new tiles. Reduced motion is respected.
- Browser storage preserves board, score, best, win acknowledgement, seed and generator position. Corrupt or unavailable storage falls back to a usable fresh game.
- A numeric seed repeats the same random stream for the same action sequence. New game restarts the active seed; a blank seed starts a random game. Seed 0 maps to 1.
- Touch swipes and mobile arrow buttons call parent callbacks. Direction keys inside inputs keep their normal editing behavior.

## Source

`src/lib/state/game2048.svelte.js` owns shared runes state and derived status; presentational components accept props and report actions through callbacks. `src/lib/components/` separates layout, crossword, résumé, contact and 2048. Browser APIs are only accessed after mounting, so every route can be prerendered. Links use `$app/paths.resolve` and artwork uses Vite imports for the production base path.

## Check and build

```sh
npm run check
npm test
npm run format:check
npm run build
BASE_PATH=/arcade npm run build
BASE_PATH=/arcade npm run preview
```

GitHub Pages uses `.github/workflows/deploy.yml` and `build/`. Set the repository Pages source to **GitHub Actions**. The intended URL remains <https://junli-gong.github.io/arcade/>; until release/deployment is verified, that URL may still show Project 1. Project 1’s source is preserved in the local `project1` tag and in the untouched sibling `../../project1` folder.

## Package and credits

- Logic package: `@junli-gong/arcade-core` v1.1.0 (public publication pending; scope needs account confirmation).
- Intended package repo: <https://github.com/junli-gong/arcade-core>.
- App repo: <https://github.com/junli-gong/arcade>.
- Framework: [Svelte 5](https://svelte.dev/docs/svelte/overview), [SvelteKit](https://svelte.dev/docs/kit/introduction); build/test tooling is declared in `package.json`.
- Seed generator: the [Park–Miller minimal standard (1988)](https://www.firstpr.com.au/dsp/rand31/p1192-park.pdf), implemented here with explicit saved state.
- The original [2048 rules](https://github.com/gabrielecirulli/2048) inform gameplay; no 2048 implementation library is used.
- OpenAI Codex assisted implementation, migration, tests, SVG/report drafts, and documentation. Project 1’s retained material has its original attribution in the course writeup.

Submission drafts and verification evidence are in `../submission`.
