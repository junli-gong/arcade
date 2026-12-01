# Junli’s Arcade

A Svelte 5 / SvelteKit arcade with asynchronous two-player Battleship, 2048, a mini crossword, About and Contact. Project 3 runs on Node with server loads and form actions. The `project2` tag identifies the previous static site.

Live site: <https://junli-arcade.onrender.com> (Render free tier; the first visit after a quiet period can take up to a minute while the site and API wake up.)

## Run

Use Node 22.12 or newer. Run `npm ci`, copy `.env.example` to `.env`, and set `API_URL` to your running Battleship API. Start the site with `npm run dev`. [API setup](https://github.com/junli-gong/arcade-api#run)

For a production build run `npm run build`, then `npm start` with `API_URL` and `ORIGIN` set. On Render, the Blueprint sets the public origin from `RENDER_EXTERNAL_URL` and takes the API origin from service settings. The API and site run as separate web services.

## Play

- `/games/battleship` lists open rooms, personal games and public results. Sign up at `/register` and log in at `/login` to host or join. Use **Refresh game** to see the other player's turn.
- `/games/battleship/[id]` shows a player their own fleet, public shot history and sunk ships. Select a square on the opposing board to fire. Use the arrow keys and Enter or Space on a keyboard. A finished game remains readable to guests.
- `/2048` supports keyboard, swipe, seed replay and local saves. `/game` is the editable mini crossword. `/`, `/about` and `/contact` remain open to visitors.

## Source and verification

`src/hooks.server.js` reads the session cookie. When a player fires, SvelteKit forwards the square to Hono and returns the board visible to that player. The site and API use the same rules for checking a shot and recognizing a finished game. [Game rules](https://github.com/junli-gong/arcade-core/tree/v2.1.0)

Run `npm run check`, `npm test`, `npm run format:check` and `npm run build` before deploying.
