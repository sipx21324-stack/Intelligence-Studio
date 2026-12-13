# GANET AI — Production OS

Next.js dashboard for AI employee production intelligence, with bilingual **English / فارسی** support and RTL for Persian.

## Stack

- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4
- next-intl (locales: `en`, `fa`)
- Recharts + XYFlow

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you will be redirected to `/en` or `/fa`.

Language switcher is in the top bar (EN / فا).

## Backend (Next.js API)

The dashboard talks to local routes under `/api`. Provider keys are read only on the server.

| Route | Purpose |
|-------|---------|
| `GET /api/health` | Backend mode: demo / hybrid / live |
| `GET /api/overview` | Dashboard payload + connection map |
| `GET /api/providers` | Providers + vault state (`?ping=1` live handshake) |
| `POST /api/providers/:id/test` | Test one provider |
| `POST /api/employees/run` | Probe an AI employee through its provider |
| `POST /api/generate` | `{ providerId, prompt, system?, model? }` |
| `GET /api/vault` | Configured vs missing env keys (no secrets) |

```bash
cp .env.example .env.local
# paste keys, then restart
npm run dev
```

Until keys exist, the UI stays in **Demo mode**. After you add e.g. `OPENAI_API_KEY`, status becomes **hybrid** and Test / employee probe hit the live API.

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Start development server |
| `npm run build`| Production build         |
| `npm start`    | Start production server  |
