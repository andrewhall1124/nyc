# nyc

Itinerary for the Hall family's NYC trip, December 23–29, 2026. Served at
[nyc.andrewmhall.com](https://nyc.andrewmhall.com).

Same stack as [andrewmhall](https://github.com/andrewhall1124/andrewmhall): SvelteKit + Tailwind,
built with `adapter-node` and deployed on Railway (push to `main` to deploy).

The itinerary lives in `src/lib/itinerary.ts`. Give an item a `start` (24-hour New York time) to
include it in the live "Next up" countdown.

First-time visitors to `/` are sent to the opening page at `/welcome`; a `welcomed` cookie skips it
after that.

```bash
bun install
bun run dev
```

## Phone alerts

People can sign their phone up for a morning summary and a heads-up one hour before each item with a
`start`. The server sends them, so the service must stay awake and run a single replica. Sign-ups and
the push keys live in `alerts.json` on the Railway volume (`.data/` locally); losing that file means
everyone has to sign up again. `src/lib/alerts.ts` decides what is sent and when.
