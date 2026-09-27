# How to Build a WNBA Live Score Tracker with Sportmicro

Sports data apps are easy to fake and hard to make durable.

A demo can fetch a response and print a few cards. A real app has to deal with loading, empties, status changes, and the awkward moments when upstream data is temporarily inconsistent.

This article walks through a small Next.js project called **WNBA Live Score Tracker**. It uses the **Sportmicro** basketball API to demonstrate a production-style data boundary for live scores, standings, and projections.

The goal is educational first: show how the project is structured, why the API client lives in its own layer, and how the UI communicates loading, empty, and error states without hiding them.

## What the app does

The repository is intentionally narrow in scope.

It currently uses three Sportmicro endpoints:

- `GET /matches-live` for live game snapshots
- `GET /standings` for WNBA standings
- `GET /player-projections` for upcoming player projections

That keeps the implementation readable while still touching the core concerns of a sports data product:

- live event updates
- event status and scores
- environment-based configuration
- API error handling
- reusable data access code

You can see the live app as a boundary around provider data rather than a generic dashboard.

## Step 1: isolate the API client

The first important decision is to keep Sportmicro access in one place.

Instead of scattering `fetch` calls through the UI, the repository puts transport logic in `lib/sportmicro/client.ts`.

The client has one job:

1. read `SPORTMICRO_API_KEY` from the environment
2. send it as a bearer token
3. throw a useful error when the response fails

That looks like this in simplified form:

```ts
const response = await fetch(url, {
  headers: {
    Authorization: `Bearer ${process.env.SPORTMICRO_API_KEY}`,
    Accept: 'application/json'
  }
});

if (!response.ok) {
  throw new Error(`Sportmicro request failed with status ${response.status}.`);
}
```

The key idea is that the UI never needs to know how the request is authenticated.

That separation makes the project safer and easier to extend.

## Step 2: type the provider responses

Sports APIs often return more fields than the UI needs, and not every field is present on every response.

This project uses TypeScript types to describe the data it expects from Sportmicro:

- `SportmicroMatch`
- `SportmicroStandings`
- `SportmicroPlayerProjection`

Those types live near the integration boundary so they can be updated without touching the entire app.

The app also maps raw API objects into UI-ready shapes. That means the React components do not have to worry about `null` handling or provider-specific naming.

## Step 3: normalize before rendering

A live score tracker should not rely on raw API fields in its components.

The repository uses helper functions in `lib/sportmicro/mappers.ts` to turn provider data into compact UI models:

- `toLiveScoreCard`
- `toStandingRow`
- `toProjectionRow`

That gives the UI a stable shape even if the upstream API grows new fields later.

A simple example:

```ts
export function toLiveScoreCard(match: SportmicroMatch) {
  return {
    matchup: `${match.away_team_name ?? match.away_team_id} at ${match.home_team_name ?? match.home_team_id}`,
    status: String(match.status_type ?? 'unknown')
  };
}
```

The point is not to invent data. It is to present whatever the provider returns in a predictable way.

## Step 4: make loading, empty, and error states visible

A sports UI should treat non-ideal states as normal states.

This repository does that in the main component:

- if the request is in flight, the page is still server-rendered and simple to understand
- if Sportmicro returns no rows, the UI shows a local empty-state message
- if the request fails, the app shows a visible error banner

That matters because users should not have to inspect the code to know whether the app is broken, empty, or waiting on data.

## Step 5: keep the app deliberately small

The live-score screen is not trying to be a full WNBA product.

That is a feature, not a bug.

The repository is designed as an example of how to work with Sportmicro in a clean, production-style way. It focuses on boundaries that matter in real systems:

- where the API key lives
- how errors propagate
- how live status and scores are rendered
- how missing data is presented honestly

## What Sportmicro contributes

Sportmicro provides the basketball data source for this example.

That includes the endpoints used here and the broader basketball API surface documented at:

- https://sportmicro.com
- https://docs.sportmicro.com/

If you are evaluating the service, this project shows a basic integration path without inventing undocumented capabilities.

## How to run it locally

Install dependencies:

```bash
npm install
```

Create `.env.local`:

```bash
SPORTMICRO_API_KEY=your_key_here
```

Start the app:

```bash
npm run dev
```

Build it:

```bash
npm run build
```

Test it:

```bash
npm test
```

## Why this structure works well for live sports data

The most useful part of a sports app is often not the visual design. It is the data boundary.

A good boundary makes it obvious:

- whether a score is current or stale
- whether a resource is empty or unavailable
- whether an upstream request failed or simply returned no rows
- which part of the app owns authentication

That is the main lesson of this repository.

## What I would add next

Possible follow-up improvements include:

- query controls for filtering by team, match, or season
- runtime schema validation for provider responses
- client-side refresh or polling for genuinely live updates
- more Sportmicro endpoints for richer game context

Those are natural next steps, but the current repo already demonstrates a useful integration pattern.

## Links

- GitHub repository: https://github.com/<publisher>/sportmicro-wnba-live-score-tracker
- Sportmicro: https://sportmicro.com/
- Documentation: https://docs.sportmicro.com/
