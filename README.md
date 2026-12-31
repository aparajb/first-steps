# First Steps

A small home-screen web app for a daily foot, calf and strength routine. It does three things:

- **Today:** the 2-minute in-bed routine, a one-tap morning first-steps pain score (0–10), and the daily routine with how-to notes for each exercise.
- **Progress:** a 28-day chart of morning scores, a streak, the week-on-week trend and day-by-day history.
- **Plan:** the current program, urgent warning signs, reminders and backup/restore.
- **Reminders:** optional web push: a morning reminder for the bed routine and score, nerve-slide reminders in the morning, at midday and in the evening, and an evening nudge only if the physio block (slides included) isn't finished. The app icon badge shows how many exercises are left today.

Exercises can be done one step at a time: each set and each move gets its own tile, with a hold timer for timed stretches (handling each side) and a short rest timer between sets. A toggle switches back to the full checklist.

The pain rule is built in. If this morning's score is worse than the last one, the app says to ease off for 2–3 days. Any exercise can be marked "sharp pain or above 5/10", which takes it out of the routine until it's undone.

All logs stay in the phone's local storage. With reminders on, the reminder server stores only the push subscription, time zone, reminder times and the date the physio block was last finished. The repo holds no personal data.

## Put it online with GitHub Pages

1. Create a new repository on GitHub, e.g. `first-steps`. Free Pages needs a public repo; the repo contains only the plan, no health data.
2. Upload these files to the root of the repo: `index.html`, `manifest.webmanifest`, `sw.js`, `README.md` and the `icons/` folder.
3. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After a minute or so, the site is live at `https://<your-username>.github.io/first-steps/`.

## Install it on an iPhone

1. Open the link in **Safari**.
2. Tap **Share → Add to Home Screen**, then **Add**.
3. Always open it from the Home Screen icon. The icon and Safari keep separate storage, so scores logged in one won't show in the other.

## Reminders (web push)

Pushes come from the shared Cloudflare Worker in the training-log repo (`worker/`); this app subscribes as `app: "first-steps"` with the same VAPID public key and Worker URL.

1. In the Worker's `APPS` secret, add `"first-steps"` with this site's origin (e.g. `https://<username>.github.io`) next to the existing apps, then save it with `npx wrangler secret put APPS` from that `worker/` folder. The secret replaces the whole map, so include every app.
2. On the phone (iOS 16.4+), open the app from its Home Screen icon: **Plan → Reminders → Turn on reminders**, then **Send a test**.
3. Delete any old Shortcuts reminder automations so you don't get doubles.

## Changing the plan

All exercises live in the `BED`, `PHASES`, `NERVE` and `EXTRA` lists near the top of the `<script>` in `index.html`. Each one has an `id`, `name`, `dose` and `how` (a list of short paragraphs).

- Keep an exercise's `id` the same when you edit its wording, so its history keeps working.
- After each change, bump `VERSION` in `sw.js` (e.g. `firststeps-v2`) so phones fetch the new copy. Then close and reopen the app.
