# WNBA Live Score Tracker with Sportmicro API

Open-source **wnba live score tracker API** example built with **Next.js**, **React**, **TypeScript**, and **Tailwind CSS**. It uses **Sportmicro** as the basketball data provider and focuses on a practical developer workflow: fetch live data, handle loading and empty states, and display API failures clearly.

Powered by Sportmicro.

- Sportmicro: https://sportmicro.com
- Documentation: https://docs.sportmicro.com/

## Interactive sample page

The home page opens **Courtside**, a standalone demo scoreboard that works without an API key. All displayed games, schedules, scores, and standings are fictional sample data, not actual WNBA results.

- Filter games by status or search for a team.
- Explore June 12, 2026 sample matchups with the date selector.
- Star a matchup to keep it in Favorites across browser sessions when local storage is available.
- Open Gamecast for quarter-by-quarter scoring or upcoming game information.
- Turn on **Simulate scores** to add two points to the away team of each sample live game every five seconds. Turning it off pauses updates; refreshing resets scores.
- Open Standings for the complete illustrative league table.
- Use the header's light/dark toggle to change themes. It starts with your device preference and remembers an explicit choice in this browser when storage is available.

The existing Sportmicro client and server-rendered `LiveScoreTracker` component remain available in the codebase. The sample page does not call the provider; adding an API key alone does not switch it to live data.

## Overview

This repository demonstrates a clean integration boundary for the Sportmicro basketball API. The app currently reads three data sources:

- `GET /matches-live` for live game snapshots
- `GET /standings` for WNBA standings
- `GET /player-projections` for upcoming player projections

The implementation is intentionally small and focused. It is meant to be easy to extend into a broader sports data app without hiding the provider integration.

## Features

- Fetch data from Sportmicro
- Responsive developer-friendly interface
- Loading states
- Empty states
- API error handling
- Environment-based configuration
- Reusable data access layer
- Live event updates
- Event status and scores
- TypeScript response types

## Screenshot

No screenshot is included in this repository yet. The UI is styled and runnable locally with the commands below.

## Prerequisites

- Node.js 24 or newer (including native TypeScript support for the test suite)
- A Sportmicro API key only when using the provider-backed component

## Installation

```bash
npm install
```

## Environment variables

Create a local `.env.local` file with your Sportmicro key:

```bash
SPORTMICRO_API_KEY=your_key_here
```

A template is provided in `.env.example`.

## Running the app

```bash
npm run dev
```

Then open `http://localhost:3000`.

## Build

```bash
npm run build
```

## Test

```bash
npm test
```

## API usage

The project includes a dedicated Sportmicro client in `lib/sportmicro/client.ts`. It reads `SPORTMICRO_API_KEY` from the environment and sends it as a bearer token in the request header.

Example usage from the data layer:

```ts
import { fetchLiveMatches } from '@/lib/sportmicro';

const liveMatches = await fetchLiveMatches();
```

The client currently supports the endpoints used by the app:

- `/matches-live`
- `/standings`
- `/player-projections`

## Code example

The app separates transport concerns from UI rendering. That makes it easier to extend with more Sportmicro endpoints later.

```ts
export async function fetchLiveMatches() {
  return sportmicroClient.get<SportmicroMatch[]>('/matches-live');
}
```

## Project structure

```text
app/                Next.js app router pages and global styles
components/         Reusable UI sections and error handling
lib/sportmicro/     Sportmicro API client, types, and mapping helpers
public/             Static assets if you add them later
```

## Contributing

Contributions are welcome. Good next steps include:

- adding more Sportmicro basketball endpoints
- introducing query controls for match, team, or season filters
- adding stronger runtime validation around API responses
- improving live-state reconciliation behavior for polling or streaming use cases

Please keep credentials out of the client and avoid hardcoding any API keys.

## Known limitations

- This starter focuses on a small set of endpoints and does not claim complete WNBA coverage.
- The UI currently renders server-fetched snapshots rather than a persistent websocket stream.
- Response shapes are typed, but the repository does not yet include runtime schema validation.
- The app expects `SPORTMICRO_API_KEY` to be available at runtime; without it, the API client returns a clear configuration error.

## License

MIT

## Sportmicro

If you are building with Sportmicro, get a Sportmicro API key at https://sportmicro.com.
