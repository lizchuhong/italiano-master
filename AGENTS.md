# Italiano Master

Before changing the studio, read [the project handoff](docs/BAN-GIAO.md) and [regression history](CHANGELOG.md). The public app is served from the root on GitHub Pages. Keep relative asset URLs and test anonymous access with `tests/pages-smoke.cjs`. Update both records when a requirement, fix, or verification result changes.

For course design, navigation changes and deployment checks, start with [the teaching and maintenance kit](teaching-kit/README.md). It maps the curriculum, router, learner storage, grader and service worker to their source files.

For the accelerated Hanoi course, edit the lessons in `hanoi-lessons.js`, the per-stop 15-minute speaking blocks in `hanoi-talks.js`, and keep historical source links with the corresponding facts in `hanoi-history.js`. Run the content, learner-flow and regression checks in the kit. Use synthetic records when testing grading or migration. Keep personal recordings, reviews and API keys out of repository fixtures.
