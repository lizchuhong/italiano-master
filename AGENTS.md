# Italiano Master

Before changing the studio, read [the project handoff](docs/BAN-GIAO.md) and [regression history](CHANGELOG.md). The public app is served from the root on GitHub Pages. Keep relative asset URLs and test anonymous access with `tests/pages-smoke.cjs`. Update both records when a requirement, fix, or verification result changes.

For course design, navigation changes and deployment checks, start with [the teaching and maintenance kit](teaching-kit/README.md). It maps the curriculum, router, learner storage, grader and service worker to their source files.

For the accelerated Hanoi course, edit the lessons in `hanoi-lessons.js`, the per-stop 15-minute speaking blocks in `hanoi-talks.js`, and keep historical source links with the corresponding facts in `hanoi-history.js`. Run the content, learner-flow and regression checks in the kit. Use synthetic records when testing grading or migration. Keep personal recordings, reviews and API keys out of repository fixtures.

## Hanoi maintenance and release history

Read [the editing rules](docs/QUY-TAC-SUA-APP.md) before editing. Preserve paragraph-level Vietnamese and Italian pairs in walking order, keep references collapsed below the primary action, and check that learners can find airport pickup and read-aloud review from the first screen. Keep review intervals independent of course, speaking and grading progress.

Every change should leave a trace for the next maintainer. Record the learner request, previous behavior, fix, regression coverage and known limits in [CHANGELOG.md](CHANGELOG.md) and [the handoff](docs/BAN-GIAO.md). Update the editing rules when behavior changes. Preserve previous release entries. Include the relevant tests and offline asset versions in Git. Run the calendar, pickup and read-aloud tests in [the teaching kit](teaching-kit/README.md) before release and verify the published build.

## Pronunciation after each lesson

Keep recording, playback and retakes available where the learner finishes, including after scheduling a reread. Reuse `ItalianAIGrader.pronunciation` and the same lesson ID across study and review. Keep the local recorder independent of Gemini. Require explicit consent for every audio submission and keep pronunciation feedback separate from writing, completion and timed practice. Run `tests/hanoi-voice.cjs` locally and against the published build using its synthetic microphone and intercepted responses.

## Walking order in Hanoi

Finish learning, listening and recall at one landmark before moving to the next. Keep Hạ Mã, Tứ trụ and the two sides of Văn Miếu Môn separate, including review and audio. Use stable guide keys for routes and storage. Follow array order for walking and group adjacent keys only for the five timed rehearsal blocks. Update the route checks, not just the counts. The per-site notes in the handoff and the editing rules describe how to preserve previous progress.

## Airport pickup in short sessions

Use the unqualified `#tour-ha-noi-3012/don-khach` link to resume on the same browser. Keep one short bilingual cue visible with playback, recall and recording. Preserve full dialogues, optional guest responses and three independent rehearsal rounds. Offer both guest choices on the bus. Skipping the story must leave its answers and review status untouched. Never infer a step from a learner’s estimate. Test a record from v76, pause, quota failure, offline reload, returning from the calendar and recording across cues. See [the editing rules](docs/QUY-TAC-SUA-APP.md).

## Continuous Hanoi reading

Make continuous reading available in one click from the studio and the accelerated course. Keep the entire bilingual script visible without expanding sections or completing drills. In `hanoi-continuous.js`, synthesize full spoken paragraphs from adjacent source keys, in order. Give Hạ Mã its own opening. Preserve alternatives, stable links, reading position, optional recording and the long practice text. Run `tests/hanoi-continuous.cjs` locally and against the published release with the existing Hanoi suites.

For v79 onward, show the full script by default. Pair each Italian guide paragraph, including in-place extras, with its Vietnamese counterpart in `hanoi-narration.js`. Keep at least 1,800 spoken Italian words at each stop, with a clearly labelled estimate at 120 words per minute. Keep the compact edition and its bookmark separate. Share the coach introduction to Hanoi across pickup, continuous reading and review. Keep the Hàng Bạc craft narrative at the Old Quarter stop. Check both guest choices and playback from the story link.

## Dated preparation and existing lessons

Use `hanoi-sprint.js` for the active day plan. Keep `/lich` and bare dates 23–30 for the current plan. Day 23 is optional. Map bare dates 20–22 to 24 and resolve older timer links by stop ID. Keep the app, both PDF calendars and progress migration tests aligned. Use `HanoiCalendar.lessonPath` for the original lessons. Preserve deep links with explicit steps, the transfer cursor, reminders, recordings, and saved lessons. Schedule each stop before its own 15-minute run. Keep the sprint timer separate from study checks and legacy rehearsals. Test every budget, the time zone and offline access with `tests/hanoi-sprint.cjs` both locally and on Pages.
