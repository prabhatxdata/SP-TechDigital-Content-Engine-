# SP TechDigital LinkedIn Content Engine

A local dashboard for generating, editing, approving, copying, and tracking LinkedIn posts for SP TechDigital.

## Run

```bash
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:5173
```

## Free System

This version does not require any paid API key. It uses:

- Local post templates
- Free live trend research through public news RSS
- Manual editing and approval
- Ultra-detailed image prompts for any image generator
- Optional Google Sheets sync through a free Google Apps Script webhook

Optional `.env`:

```text
PORT=5173
SHEETS_WEBHOOK_URL=your_google_apps_script_web_app_url
OPENAI_API_KEY=your_openai_api_key_optional
```

## Optional AI Mode

The app works without any API key. If `OPENAI_API_KEY` is present in `.env`, it will try AI generation first. If the key is missing, invalid, or the request fails, it automatically falls back to the free local generator.

Do not share API keys in chat or commit them to public repositories.

## Google Sheets Content Calendar

The app can save approved and posted records to a Google Sheet with two tabs:

- `linkedin`
- `instagram`

Setup:

1. Create a Google Sheet.
2. Create two tabs named `linkedin` and `instagram`.
3. Open `Extensions > Apps Script`.
4. Paste the code from `google-apps-script.js`.
5. Replace `PASTE_YOUR_GOOGLE_SHEET_ID_HERE` with your spreadsheet ID.
6. Deploy as a Web App.
7. Set access to allow requests from the app.
8. Copy the Web App URL into `.env` as `SHEETS_WEBHOOK_URL`.
9. Restart the local app with `npm run dev`.

When you click `Approve & Save`, the app sends the full content calendar record to the correct platform tab.

Saved columns include:

- record ID, platform, status, dates
- category and title
- full post/caption content
- hashtags and CTA
- image prompt
- trend notes and source URLs
- business profile details
- manual posting notes

## Safety

This app does not log in to LinkedIn, scrape LinkedIn, or autopost. The intended workflow is:

1. Generate draft
2. Edit
3. Approve
4. Copy
5. Paste manually on LinkedIn
6. Mark as posted

Each generated draft also includes an ultra-detailed image prompt that can be copied into an image generation tool.
