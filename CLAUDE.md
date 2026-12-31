# First Steps

iPhone home-screen web app (PWA) for a daily foot, calf and strength rehab routine. Hosted on GitHub Pages from `main` / root: every push to `main` goes live.

## How it's built
- No build step or dependencies. Everything is in `index.html` (inline CSS and JS); plus `manifest.webmanifest`, `sw.js` (offline cache) and `icons/`.
- Exercise content lives in `BED`, `PHASES`, `NERVE` and `EXTRA` near the top of the script. `META` splits exercises into steps: `sets` (one tick per set, rest timer), `parts` (one tile per move), `hold`/`sides` (hold timer).
- Step ids: `id#n` = set n, `id~n` = part n. A plain `id` tick means the whole exercise.
- Reminders: web push through the shared Worker in the training-log repo (`../training-log/worker`, app `first-steps`). Changing that Worker affects every app using it. Push settings live in a separate key `firststeps.push`; `syncStatus()` updates the badge (exercises not fully done today), the `fs-status` cache that `sw.js` reads for notification text, and the Worker's "done today" flag. "Done" = the physio block **plus** all three nerve slides (`blockDone`). Worker secrets live only in Cloudflare.

## Look
- Same design system as `../training-log` (iOS-style type, 8-pt spacing `--s1`–`--s6`, borderless cards with `--shadow`, grouped lists, tab bar, switches). Port its component styles rather than inventing new ones, so the two apps stay alike.
- Kept apart by colour: warm-tinted greys (`--bg` #F5F2ED light / #0F0D0B dark) and a **terracotta accent** (`--accent` #B4532A / #F08A5D). Training Log is teal. Don't move First Steps back toward green or teal.
- `--stop` is crimson (#D70015 / #FF4D5E) and must stay clearly red next to the terracotta. Done is a solid accent fill; hurt-flag controls never are. `--good` (green) is for "fine" states: switches, the chart's 0–3 band, good messages. `--warn` is amber.
- Use the CSS variables, never hard-coded colours. Both light and dark are set in `:root` and its `prefers-color-scheme: dark` block. The theme-color metas and `manifest.webmanifest` use the light `--bg`.
- Icon: the cream footprint on terracotta #B4532A in `icons/icon-180/192/512.png` (512 is also the maskable one). If the accent changes, recolour all three and bump `VERSION`.

## Rules
- **The physio's program comes first.** The current program is `PHASES.pt1`. Don't add, remove or change exercises unless asked; the physio decides progressions.
- **Never lose saved data.** Logs live in `localStorage` key `firststeps.v1` on the phone (push code never touches it). Keep exercise `id`s stable; if a structure must change, migrate old data in `load()` (see the phase migration there).
- **Bump `VERSION` in `sw.js`** on every change, or phones keep the old copy.
- **This repo is public.** No names, gendered or first-person wording, health conditions, scan results or medications in code, comments, README or commits.

## Checking changes
- Preview: `python3 -m http.server 8000`, open http://localhost:8000 at a phone width (~390 px), check the console for errors.
- Test the step flow (Done, Skip, Undo, timers, list toggle) and that History still shows past days.
- For style changes, check light **and** dark mode.
