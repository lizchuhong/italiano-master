# AI grading for the separate Hanoi tour roadmap

Open `#tour-ha-noi-3012`. The entry test and all nine tour stages now accept Italian text or an audio recording. The original course state is unchanged. Multiple-choice questions remain locally scored against their answer key; the removed self-ratings are never used as AI scores.

The personal studio uses the same validated Gemini transport for writing and speech. Its submission history is independent of the Hanoi roadmap. Studio audio is saved in IndexedDB on this device.

## Personal setup (free-tier account required)

1. Open https://aistudio.google.com/apikey and create a key in a project with the **Free Tier** available and **no linked billing account**. Some accounts may need provider verification. If the free tier is unavailable, stop; do not enable paid billing for this feature.
2. In the roadmap, expand **Kết nối AI miễn phí · khóa cá nhân**. Paste your own key and confirm that the project is free-tier. Never put a key in Git, a chat message, or a shared configuration file.
3. Select text or audio, review the submission, consent to sending that submission to Google, and press **Gửi AI chấm**.

The app cannot infer a project's billing tier from an API key. This is a personal bring-your-own-key feature, not a shared production API service. It keeps the key only in a closure in the current page session (cleared on disconnect/pagehide); it is not persisted, logged, included in exports, or embedded in the repository. Each user supplies their own key. For a shared service, use an authenticated backend and server-side secrets rather than distributing a shared key.

## Costs and data

- Fixed model: `gemini-3.5-flash-lite`, standard `generateContent`, no grounding/tools, no automatic retries, no fallback model, one in-flight request at a time.
- Free-tier eligibility, quotas and prices are controlled by Google, not guaranteed by this app. An input key from a paid project could incur charges; the app warns against using one and cannot verify billing itself.
- HTTP 429/403/404 leaves the submission ungraded and offers no upgrade path.
- The user explicitly consents to sending the selected practice submission to Google. Google's free-tier terms may allow product improvement using inputs/outputs. Avoid real guest data.
- Request auth is in `x-goog-api-key`, not the URL; requests use `no-store`, omit credentials and reject redirects. The PWA service worker ignores non-GET and cross-origin requests.
- Audio is kept only in memory for this page and may be downloaded before navigation. Text drafts and AI feedback persist under `italiano-tour-ai-v1:<task-id>` on this device. No automatic cross-device synchronization.

## Assessment boundaries

The rubric version is `tour-rubric-1`: three criteria, each 0–4; the UI calculates the sum. The model must provide actual evidence and Vietnamese feedback. Text is never given a speaking/pronunciation score. For audio, Gemini transcribes short phrases and tags the phrases supporting each criterion. The app displays those phrases directly. If a positive score lacks a tagged phrase, the learner can still review the transcript and the other criteria. The app shows a total only when all three scores are available. It omits suggested audio corrections whose original wording cannot be found in the transcript. Silent or unintelligible submissions receive no score. AI can still be wrong; no CEFR certification, tour-readiness guarantee or verification of historical facts is inferred. The old course and roadmap checklists are not automatically completed from a grade.

## Official references checked 2026-12-08

- Model modalities and free-tier pricing: https://aistudio.google.com/docs/models/gemini-3.5-flash-lite
- General pricing: https://ai.google.dev/gemini-api/docs/pricing
- Keys and security: https://ai.google.dev/gemini-api/docs/api-key
- Billing: https://ai.google.dev/gemini-api/docs/billing
- Audio: https://ai.google.dev/gemini-api/docs/audio
- Structured output: https://ai.google.dev/gemini-api/docs/structured-output
- Terms: https://ai.google.dev/gemini-api/terms

## Tests

No runtime dependencies, framework or build step were added to the app. DOM tests use an external jsdom installation:

```sh
npm install --prefix /tmp/italiano-test jsdom --no-audit --no-fund
NODE_PATH=/tmp/italiano-test/node_modules node --test tests/ai-grader.test.cjs
node --check italian-ai-grader.js
node --check hanoi-roadmap.js
git diff --check
```

Tests use a mocked provider, never a real credential. They cover consent and key guards, score validation, audio vs text separation, quota/auth handling, persistence/invalidation, unsafe HTML, disconnect, and isolation of original course/roadmap progress. A live paid/free account call and native microphone behavior require the user's own free-tier setup and device; they must not be represented as verified by the mock tests.
