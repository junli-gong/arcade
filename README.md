# Junli’s Arcade

This SvelteKit arcade contains Crossword, 2048, Battleship, and Project 4's live Liar’s Dice. The `project4` branch adds multiplayer rooms and GitHub sign-in. The site and API use the same published `@junli-gong/arcade-core` rules package.

Live site: <https://junli-arcade4.onrender.com/games/liars-dice> · Live API: <https://junli-arcade4-api.onrender.com>

## Run locally

Use Node 22.17 or newer. Run `npm ci`, copy `.env.example` to `.env`, and set `API_URL` to the Hono API and `PUBLIC_SOCKET_URL` to its `/ws` endpoint (`ws://` locally, `wss://` in production). Run `npm run dev`. For GitHub sign-in, set `GITHUB_CLIENT_ID` and `GITHUB_REDIRECT_URI` for a development OAuth app whose callback is `http://127.0.0.1:5174/login/github/callback`. The API holds the client secret.

From the parent `project4` directory, `node scripts/preview.mjs` starts a local MongoDB, API, and built site at `http://127.0.0.1:5174`. `node scripts/demo-accounts.mjs` creates three local players and writes credentials to a gitignored `.local` file. The preview has no GitHub OAuth credentials until configured.

For production, run `npm run build` and `npm start` with `ORIGIN`, `API_URL`, and `PUBLIC_SOCKET_URL`. The Render Blueprint defines a separate Project 4 web service on the `project4` branch. Set `API_URL`, `PUBLIC_SOCKET_URL`, `GITHUB_CLIENT_ID`, and `GITHUB_REDIRECT_URI` in Render. The original Project 3 deployment remains separate.

## Play

- `/games/liars-dice` lists waiting, personal, and finished rooms. Sign in to create a shareable room link. Three to six **online** members can start; any joined member can press **Start game**. A late join receives `409`.
- `/games/liars-dice/[id]` shows everyone's name, online status, and dice **count**. Only you see your current dice faces. On your turn, choose a higher quantity/face bid or challenge. A challenge reveals the previous round's dice; the next round is private again. An offline current player has 30 seconds to return before forfeiting.
- `/high-score` lists players by completed wins. `/games/battleship`, `/2048`, `/game`, `/about`, and `/contact` remain available.

The chosen variant uses wild ones, bids of faces 2–6, a five-die start, and no calza or palifico. The creator begins. A higher bid increases quantity or increases face at the same quantity; quantity cannot exceed all dice in play. A correct challenged bid costs the challenger one die, otherwise the bidder loses one. The last player with dice wins.

## How the services work together

SvelteKit server loads and actions call the API over HTTP for login, room lists, creation, joining, high scores, and a short-lived socket ticket. The session token stays in an HttpOnly cookie. Browser JavaScript receives only a signed, one-use ticket valid for 30 seconds. It opens a WebSocket directly to the API, sends the ticket as its first message, joins the room, and receives a state filtered for that player. Each reconnect requests a fresh ticket and restores its own dice. Browser code does not decide turns, roll dice, or award wins; local `isHigherBid` only helps disable an invalid bid before the server checks again.

GitHub login begins at `/login/github`. SvelteKit stores a random HttpOnly OAuth state cookie, checks the returned state with a constant-time comparison, and sends the one-time code to the API. The API exchanges the code with its client secret and creates the same kind of session as password login. Existing password login continues to work. GitHub and password accounts with the same **verified primary email** are linked; see the API README for the policy.

The page uses native buttons and selects for keyboard play, visible focus states, text labels on dice and presence, and an `aria-live` game announcer. At 320 px, player rows wrap and navigation scrolls horizontally.

## Verification

Run `npm run check`, `npm test`, `npm run format:check`, and `npm run build`. The API runs multiplayer and OAuth integration tests. Test locally with three browser sessions and inspect a six-player room at 320 px.
