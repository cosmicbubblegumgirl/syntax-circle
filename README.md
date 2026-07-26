# Syntax Circle

Syntax Circle is a playful space-tech study forum for learners moving through the SAP Experience Accelerator. It includes real learner accounts, editable profiles, saved progress, The Timewarp Lab, The Curiosity Vortex, an Experience Feed, Prep Orbit, Circle Members, interactive sandboxes and a lightning-bolt Accelerate action.

## What Is Included

- Login, account creation, logout and recovery request flow
- Learner profiles with uploaded picture previews, biography, skills, goals and links
- Progress tracking across Experience Accelerator modules
- The Timewarp Lab for study sessions, catch-up copies and suggested schedules
- Timewarp Studio with 80 timetable card designs, sticker controls, browser reminders and calendar invite helpers
- Pomodoro Focus Dock with timetable linking, 40 skins, focus-wave audio and saved focus counts
- Breathing Cloud with calm breathing exercises for anxious study moments
- The Curiosity Vortex for questions, answers, comments, accepted answers and reports
- Experience Feed for posts, images, snippets, comments and member filters
- Circle Members directory with public learner progress summaries
- Orbit Sandbox for HTML, CSS and JavaScript experiments
- Prep Orbit for Coderbyte, Codebyte and TestGorilla-style assessment warm-ups
- Developer Track LB2 and LB3 revision notes inside Xayle
- Xayle, the summonable orbit companion with hints, quizzes, file drops, code review and study plans
- Duplicate-safe Accelerate button with a contained lightning animation

## Current Structure

- `index.html` holds the page shell.
- `styles.css` holds the responsive visual system and lightning animation.
- `app.js` holds the browser app, view routing and live service calls.
- `assets/` contains the Syntax Circle logo and icon.
- `supabase/schema.sql` contains an optional Supabase schema and row-level policies.

The live GitHub Pages build connects to the existing hosted Syntax Circle service. That service stores accounts, profiles, modules, progress, timetable sessions, posts, questions, answers, comments, reports and Accelerates.

## Environment Variables

Only needed if the project is later moved to Supabase:

```text
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Keep real values out of source control.

## Supabase Setup Option

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor.
3. Create a public storage bucket for profile and post images.
4. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to your local environment.
5. Replace the live service calls in `app.js` with Supabase client calls if the app is moved to that backend.

## Run Locally

Use either option:

```text
node server.js
```

Then open:

```text
http://127.0.0.1:5179/
```

You can also open `index.html` directly for the front-end shell, but the local server gives the smoothest browser behavior.

## Test The Lightning Button

1. Create an account or sign in.
2. Open Experience Feed or The Curiosity Vortex.
3. Press an Accelerate button.
4. Confirm the bolt flashes, a strike appears, a pulse expands, sparks scatter and the count bounces.
5. Press it again to remove the acceleration.

Reduced-motion users receive a simpler color and scale change.

## Remaining Setup Notes

- Password recovery currently records a recovery request. A mail provider can be added later for self-service reset links.
- Uploaded images are validated in the browser and stored as small encoded image strings by the current service. Supabase Storage can replace this if the optional setup is adopted.
- Community reports are stored for review; a moderator console can be added later.
