# Junli’s Arcade

A Svelte 5 / SvelteKit arcade with asynchronous two-player Battleship, 2048, a mini crossword, About and Contact. Project 3 runs on Node with server loads and form actions. The `project2` tag identifies the previous static site.

## Run

Use Node 22.12 or newer. Install with `npm ci`. Copy `.env.example` to `.env` and set `API_URL` to the Hono service origin. Start the development server with `npm run dev`. The parent Project 3 README describes the standalone two-service preview with MongoDB and the local release tarball.

For a production build run `npm run build`, then `npm start` with `API_URL` and `ORIGIN` set. On Render, the Blueprint sets the public origin from `RENDER_EXTERNAL_URL` and takes the API origin from service settings. The API and site run as separate web services.

## Play

- `/games/battleship` lists open rooms, personal games and public results. Sign up at `/register` and log in at `/login` to host or join. Use **Refresh game** to see the other player's turn.
- `/games/battleship/[id]` shows a player their own fleet, public shot history and sunk ships. Select a square on the opposing board to fire. Use the arrow keys and Enter or Space on a keyboard. A finished game remains readable to guests.
- `/2048` supports keyboard, swipe, seed replay and local saves. `/game` is the editable mini crossword. `/`, `/about` and `/contact` remain open to visitors.

## Source and verification

`src/hooks.server.js` resolves the login session. Only server modules call the Hono API. The browser submits same-origin forms and gets a filtered game from the server load. Both services depend on `@junli-gong/arcade-core` 2.1.0. The original 2048 rules and component structure are retained.

Run `npm run check`, `npm test`, `npm run format:check` and `npm run build`. End-to-end checks for Project 3 are in the sibling `submission/qa` directory. The npm rules package and Hono service have their own tests and documentation.
