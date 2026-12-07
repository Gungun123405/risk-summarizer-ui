# Client Risk Summarizer: UI

![Screenshot of the Client Risk Summarizer UI](docs/screenshot.png)

React (Vite) frontend for the [Client Risk Summarizer API](https://github.com/Gungun123405/risk-summarizer). Paste a news article to get its category, a confidence score, a two-sentence risk-focused summary, and extracted entities (organizations, money, percentages, dates).

## Features

- Category and confidence display, with a notice when the classifier is unsure
- Specific messages for blank input, an unreachable server, and a failing summarization service
- 20,000-character limit with a live counter, matching the API
- API address configurable through an environment variable

## Run locally

1. Start the backend (see its README). It listens on `http://127.0.0.1:8000`.
2. In this folder:

```bash
npm install
cp .env.example .env     # Windows PowerShell: Copy-Item .env.example .env
npm run dev
```

Open the address Vite prints (usually `http://localhost:5173`).

## Configuration

`VITE_API_URL` sets the API address (default `http://127.0.0.1:8000`). If the UI runs on a different origin, add that origin to the backend's `ALLOWED_ORIGINS` setting.

## Build

```bash
npm run build
```

## Tech

React, Vite, and plain `fetch`. The model, prompts, and entity extraction live in the [backend](https://github.com/Gungun123405/risk-summarizer).