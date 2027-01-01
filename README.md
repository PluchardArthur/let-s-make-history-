# Let’s make history

A card game to learn history, on phone and computer. Spin a 3D globe, pick a country, pick a period, and advise its leaders.

Play: https://lets-make-history.pages.dev

## How it works

- One card, one crisis, two answers: swipe left or right, or use the arrow keys.
- Keep four gauges above zero. At zero you face a crisis and replay the chapter.
- After each choice, the game tells what really happened.
- At the end of each chapter, put events back in order. Misplaced ones can come back later.
- At the end of a period, a recap shows every choice you made and whether it matches what really happened.
- Progress is saved in the browser after every move. The Save screen gives a short code, like `KTM-492`, to continue on another device.

The characters and their lines are fictional. The facts shown after each choice are historical; the effects on the gauges are game balance, not judgments.

## Periods

| Place | Period | Years | Events |
| --- | --- | --- | --- |
| United States | 1. Birth of a nation | 1776–1865 | 35 |
| United States | 2. Modern America | 1970–today | 29 |

## Files

| File | Content |
| --- | --- |
| `stories/` | One file per period: chapters, cards, gauges, endings |
| `globe.js` | The 3D globe |
| `dessins.js` | Characters, scenery and animated effects (SVG) |
| `musique.js`, `music/` | Music player and loops |
| `tools/` | The music scores (`compose.js`) and the script that writes the MP3 files |
| `jeu.js`, `style.css` | Rules, screens, saves, look |
| `functions/api/save.js`, `tools/saves.sql` | Short save codes: a Cloudflare Pages Function and its D1 table (binding `DB`) |
| `lib/` | d3-geo, d3-array, topojson-client (ISC) and Natural Earth country shapes |

## Add a period

1. Copy a file of `stories/`, change its `id`, `country` (ISO 3166-1 numeric code) and content. Card ids must be unique across all periods.
2. Load it in `index.html`.
3. For a new country, add its longitude and latitude to `CENTRES` in `jeu.js`. The pin and the gold color appear on the globe.
4. In `dessins.js`, give each card an effect in `ANIMS`.

To try it on a computer: `python3 -m http.server`, then open http://localhost:8000. For the save codes too: `npx wrangler pages dev . --d1 DB`, after creating the table with `tools/saves.sql`.
