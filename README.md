# Stoshi Wallet Website

Landing page for the Stoshi Wallet app. Next.js, zero analytics, zero tracking cookies, strict CSP (see `next.config.ts`).

## Run
```bash
npm install
npm run dev
```

## Environment
Copy `.env.example` to `.env`:
- `NEXT_PUBLIC_WALLET_API_URL` — wallet backend base URL; live market metrics come from `GET /market`. Empty shows an honest placeholder, never invented numbers.
- `NEXT_PUBLIC_PLAY_STORE_URL` — Google Play listing URL once published. Empty shows a disabled "coming soon" CTA.

## Checks
```bash
npm test
npm run typecheck
npm run build
```
