# VisionAI backend starter

The Android app must NOT contain a provider secret/API token. Put provider credentials on a server.

This folder is a small Node.js/Express starting point. The `/api/generate` route is intentionally a placeholder;
it does not generate videos until a provider and its current API contract are configured.

## Run locally
1. Install Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and set `PORT`.
4. Run `npm start`.

Before connecting a real provider:
- Confirm its current pricing, free quota, supported text-to-video and image-to-video models.
- Implement provider-specific upload, job polling, and MP4 retrieval on the server.
- Keep API keys in server environment variables, never in the Android app.
- Add authentication, rate limits, upload-size limits, content moderation, and spending caps.
