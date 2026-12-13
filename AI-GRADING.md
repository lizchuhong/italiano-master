# Personal Gemini grading for the studio and Hanoi tour

Open `#tour-ha-noi-3012`. The entry test and all nine tour stages now accept Italian text or an audio recording. The original course state is unchanged. Multiple-choice questions remain locally scored against their answer key; the removed self-ratings are never used as AI scores.

The personal studio uses the same validated Gemini transport for writing and speech. Its submission history is independent of the Hanoi roadmap. Studio audio is saved in IndexedDB on this device.

## Personal setup (free-tier account required)

1. Open https://aistudio.google.com/apikey and create a key in a project with the **Free Tier** available and **no linked billing account**. Some accounts may need provider verification. If the free tier is unavailable, stop; do not enable paid billing for this feature.
2. Open **Chấm bằng API cá nhân** at [#huong-dan](https://lizchuhong.github.io/italiano-master/#huong-dan) or the settings inside an exercise. Confirm the Free Tier project. Never send a key in chat or add it to Git.
3. On your own device, choose **Lưu khóa cho các bài sau**. On a shared computer, choose **Dùng khóa trong phiên này** and close that tab when done. Use **Quản lý khóa** to replace a saved key or **Ngắt AI và xóa khóa** to forget it.
4. Review the text or audio, consent to sending that submission to Google and press the grading button. A saved key preselects Gemini in new studio exercises. Local simulation remains available. Saving or restoring a key never calls Google.

### Device storage and trust boundary

The previous release kept the key only in memory. There is no historical key to migrate. Saving is explicit. Web Crypto encrypts each credential with AES-GCM using a random 96-bit IV and a new non-exportable 256-bit CryptoKey. IndexedDB stores the ciphertext, IV and CryptoKey together in one transaction in `italiano-gemini-device-v1` / `credentials` / `gemini`. Deleting that record removes all three. The password input is cleared after use. The key stays out of learner storage, backup JSON, page URLs, cache and application logs.

Anyone with access to this browser profile or script execution on the same origin, including other projects served under the same Pages host, could use or recover the key. Use a trusted personal profile only. Private windows, clearing site data and browser storage policies can prevent recovery. Session-only grading and local simulation are alternatives when persistence is unavailable. Open tabs supporting BroadcastChannel receive only a change notification and re-read the record. A session-only choice stays local to its tab. Forgetting the browser copy does not revoke a Google key. Revoke compromised credentials in AI Studio.

## Costs and data

- Fixed model: `gemini-3.5-flash-lite`, standard `generateContent`, no grounding/tools, no automatic retries, no fallback model, one in-flight request at a time.
- Free-tier eligibility, quotas and prices are controlled by Google, not guaranteed by this app. An input key from a paid project could incur charges; the app warns against using one and cannot verify billing itself.
- Only HTTP 429 with a structured Google QuotaFailure violation identifying **both** a daily limit and Free Tier suggests managing the key. Explicit zero limits, minute limits and ambiguous responses give no replacement prompt. RetryInfo and Retry-After can suggest a delay. Google applies [limits per project](https://ai.google.dev/gemini-api/docs/rate-limits). A second key in that project shares its quota. There is no background polling, automatic key rotation or quota counter.
- HTTP 503 keeps a manual retry path. Authorization failures and unavailable models have separate messages. No provider error body is copied to the saved quota warning. See [Google troubleshooting](https://ai.google.dev/gemini-api/docs/troubleshooting).
- The user explicitly consents to sending the selected practice submission to Google. Google's free-tier terms may allow product improvement using inputs/outputs. Avoid real guest data.
- Request auth is in `x-goog-api-key`, not the URL; requests use `no-store`, omit credentials and reject redirects. The PWA service worker ignores non-GET and cross-origin requests.
- Hanoi tour audio is kept only in memory for this page and may be downloaded before navigation. Text drafts and AI feedback persist under `italiano-tour-ai-v1:<task-id>` on this device. No automatic cross-device synchronization.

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

See [the handoff](docs/BAN-GIAO.md) for Playwright setup. Run `node tests/gemini-device.cjs http://localhost:8000/` for the complete browser flow. It generates disposable values, intercepts Gemini, restarts a temporary Chromium profile and removes it after the run.

Tests use a mocked provider, never a real credential. They cover consent and key guards, score validation, audio vs text separation, quota/auth handling, persistence/invalidation, unsafe HTML, disconnect, and isolation of original course/roadmap progress. A live paid/free account call and native microphone behavior require the user's own free-tier setup and device; they must not be represented as verified by the mock tests.
