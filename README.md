# DeckLab Website

Marketing site for **DeckLab** — custom house-attached decks and pergolas, with a multi-step lead form that returns an estimated price range.

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Home — overview and trust signals |
| `/decks` | House-attached deck landing page |
| `/pergolas` | Pergola landing page |
| `/quote` | Multi-step estimator + lead capture |

## Quote flow

1. Project type (deck, pergola, or both)
2. Size and material
3. Optional add-ons (railing, stairs, lighting, etc.)
4. Timeline
5. Contact info
6. Calculated price range + confirmation

Leads are appended to `data/leads.json` (gitignored in production — wire to email/CRM as needed). Adjust pricing logic in `src/lib/quote.ts`.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run build
npm start
```

Deploy to Vercel, Netlify, or any Node host that supports Next.js App Router.

## GitHub Pages

The site deploys automatically on push to `main` via GitHub Actions.

**Live URL:** https://coltonzachary.github.io/DeckLab/

### Enable Pages (one-time)

1. Open **Settings → Pages** on [github.com/ColtonZachary/DeckLab](https://github.com/ColtonZachary/DeckLab)
2. Under **Build and deployment**, set **Source** to **GitHub Actions**
3. Push to `main` — the workflow builds a static export and publishes the `out` folder

The quote form shows your price range on GitHub Pages (no server). To capture leads, connect a service like [Formspree](https://formspree.io) or deploy the API on Vercel.

## Customize

- Update phone/email in `src/components/Footer.tsx`
- Edit base pricing in `src/lib/quote.ts`
- Replace placeholder stats on the home page
- Connect `/api/leads` to SendGrid, Resend, HubSpot, etc.
