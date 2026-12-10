# PlayHub 🎮

A collection of fun browser games in one site. It has no dependencies and runs on Node's built-in `http` module, so it deploys to the Koyeb free plan with no build step.

## Games

| Game | Inspired by | Notes |
|---|---|---|
| Five Letters | Wordle | Daily word plus unlimited mode, stats, share grid |
| Deep Dive | Krillion | 7 prompts, 25s each, rarer answers score more |
| Crowd Pleaser | Noillirk | 7 prompts, 15s each, the most common answer scores most |
| GeoSpot | WorldGuessr / GeoGuessr | Satellite view, pin your guess, 5 rounds |
| Who's That Baller? | Guess the footballer | Nation, league, club, position and age clues |
| Flag Rush | Flag quizzes | 60-second flag sprint |
| Higher or Lower | Higher Lower game | Country population streaks |
| 2048 | 2048 | Keyboard and swipe |

Deep Dive and Crowd Pleaser score against **real player answers**. The server counts every valid answer, so popularity shifts as people play. Before anyone has played, it starts from a built-in popularity guess.

## Run locally

```bash
node server.js
# open http://localhost:8000
```

## Deploy on Koyeb (free)

1. Push this folder to a GitHub repo.
2. In Koyeb, choose **Create Web Service**, then **GitHub**, and pick the repo.
3. Builder: **Buildpack** (it auto-detects Node). The run command is `npm start`, which is already set in `package.json`.
4. Exposed port: **8000**. Health check path: `/health`.
5. Instance: **Free**. Deploy.

Koyeb sets `PORT` automatically, and the server reads it.

> The free instance has no persistent disk and sleeps when idle. The crowd answer counts live in `counts.json` and reset on redeploy or restart. The games still work because they fall back to the built-in popularity order.

## Deploy on Netlify (free)

1. In Netlify, choose **Add new site**, then **Import an existing project**, then **GitHub**, and pick this repo.
2. Leave every build setting as it is. `netlify.toml` already sets the publish folder (`public`) and the function folder.
3. Deploy. The games are static pages, and `/api/*` runs as a Netlify Function (`netlify/functions/api.js`).

> On Netlify, crowd answer counts are kept in memory and reset often. Scoring still works from the built-in popularity order.

## Customizing

- **Prompts and answers:** `prompts.js`. List answers from most to least common and use `|` for alternate spellings.
- **Wordle words:** `public/games/words.js`.
- **Footballers:** `public/games/players.js`. Update it when transfers happen.
- **GeoSpot locations:** the `SPOTS` list in `public/games/geospot.html`.
- **Game logic for the answer games:** `lib/game.js` (shared by `server.js` and the Netlify function).
- **Add a game:** drop an HTML file in `public/games/` and add an entry to the `GAMES` list in `public/index.html`.
