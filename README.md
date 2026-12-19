# First Steps

A small home-screen web app for a daily foot, calf and strength routine. It does three things:

- **Today:** the 2-minute in-bed routine, a one-tap morning first-steps pain score (0–10), and the daily routine with how-to notes for each exercise.
- **Progress:** a 28-day chart of morning scores, a streak, the week-on-week trend and day-by-day history.
- **Plan:** a phase switch, urgent warning signs, reminder setup and backup/restore.

Exercises can be done one step at a time: each set and each move gets its own tile, with a hold timer for timed stretches (handling each side) and a short rest timer between sets. A toggle switches back to the full checklist.

The pain rule is built in. If this morning's score is worse than the last one, the app says to ease off for 2–3 days. Any exercise can be marked "sharp pain or above 5/10", which takes it out of the routine until it's undone.

All data stays in the phone's local storage. Nothing is sent anywhere, and the repo holds no personal data.

## Put it online with GitHub Pages

1. Create a new repository on GitHub, e.g. `first-steps`. Free Pages needs a public repo; the repo contains only the plan, no health data.
2. Upload these files to the root of the repo: `index.html`, `manifest.webmanifest`, `sw.js`, `README.md` and the `icons/` folder.
3. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After a minute or so, the site is live at `https://<your-username>.github.io/first-steps/`.

## Install it on an iPhone

1. Open the link in **Safari**.
2. Tap **Share → Add to Home Screen**, then **Add**.
3. Always open it from the Home Screen icon. The icon and Safari keep separate storage, so scores logged in one won't show in the other.

## Daily reminder (Shortcuts)

1. Open **Shortcuts → Automation → + → Time of Day**.
2. Pick a time, set **Repeat: Daily** and **Run Immediately**, then tap **Next**.
3. Choose **New Blank Automation**, add **Show Notification**, and enter something like "First Steps: 2-minute bed routine, then rate your first steps".
4. Optional: add a second automation for the daily routine at a time that suits.

The notification is a nudge; tapping it opens Shortcuts, not the app. Keep the First Steps icon on the first Home Screen page or in the dock so it's one tap away.

## Changing the plan

All exercises live in the `BED`, `PHASES` and `EXTRA` lists near the top of the `<script>` in `index.html`. Each one has an `id`, `name`, `dose` and `how` (a list of short paragraphs).

- Keep an exercise's `id` the same when you edit its wording, so its history keeps working.
- After each change, bump `VERSION` in `sw.js` (e.g. `firststeps-v2`) so phones fetch the new copy. Then close and reopen the app.

## Later: real web push

iOS (16.4+) supports push for Home Screen web apps, but the push has to come from a server. One way to do it is a scheduled GitHub Actions workflow or a Cloudflare Worker cron that sends a Web Push message (VAPID keys) to the saved subscription. The app would also need a "Turn on reminders" button and a `push` handler in `sw.js`.
