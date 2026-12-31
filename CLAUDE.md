# First Steps

iPhone home-screen web app (PWA) for a daily foot, calf and strength rehab routine. Hosted on GitHub Pages from `main` / root: every push to `main` goes live.

## How it's built
- No build step or dependencies. Everything is in `index.html` (inline CSS and JS); plus `manifest.webmanifest`, `sw.js` (offline cache) and `icons/`.
- Exercise content lives in `BED`, `PHASES`, `NERVE` and `EXTRA` near the top of the script. `META` splits exercises into steps: `sets` (one tick per set, rest timer), `parts` (one tile per move), `hold`/`sides` (hold timer).
- Step ids: `id#n` = set n, `id~n` = part n. A plain `id` tick means the whole exercise.
- Reminders: web push through the shared Worker in the training-log repo (`../training-log/worker`, app `first-steps`). Changing that Worker affects every app using it. Push settings live in a separate key `firststeps.push`; `syncStatus()` updates the badge (exercises not fully done today), the `fs-status` cache that `sw.js` reads for notification text, and the Worker's "done today" flag. "Done" = the physio block **plus** all three nerve slides (`blockDone`). Worker secrets live only in Cloudflare.

## Rules
- **The physio's program comes first.** The current program is `PHASES.pt1`. Don't add, remove or change exercises unless asked; the physio decides progressions.
- **Never lose saved data.** Logs live in `localStorage` key `firststeps.v1` on the phone (push code never touches it). Keep exercise `id`s stable; if a structure must change, migrate old data in `load()` (see the phase migration there).
- **Bump `VERSION` in `sw.js`** on every change, or phones keep the old copy.
- **This repo is public.** No names, gendered or first-person wording, health conditions, scan results or medications in code, comments, README or commits.

## Checking changes
- Preview: `python3 -m http.server 8000`, open http://localhost:8000 at a phone width (~390 px), check the console for errors.
- Test the step flow (Done, Skip, Undo, timers, list toggle) and that History still shows past days.
