# Gold Insight

Gold Insight is a bilingual (Arabic/English) gold-market analysis and trading-signals platform.

## Product scope

- First market: XAUUSD (gold vs. US dollar).
- Analysis, educational content, and trading signals only.
- Users execute trades themselves with their own external broker.
- No custody of customer funds and no in-platform trade execution in the first release.
- Automated signals require administrator approval before publication.

## Current milestone

The repository contains the first responsive landing page built with Next.js, React, TypeScript, and custom CSS. It includes Arabic/English switching, RTL/LTR layout, a light/dark theme toggle, product sections, pricing placeholders, and clear disclosures that market figures are illustrative.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Environment

Copy `.env.example` to `.env.local` when integrations are introduced. Never commit API secrets, service-role keys, or private credentials.

## Roadmap

1. Landing page and brand system.
2. Authentication and user profiles.
3. Licensed XAUUSD market data and chart integration.
4. Admin-reviewed trading signals and performance history.
5. AI market assistant.
6. Academy, subscriptions, notifications, and administration.

## Important

Gold Insight provides informational and educational content. It does not guarantee trading results or provide brokerage services.