import { ErrorBanner } from './error-banner';
import { SectionCard } from './section-card';
import { toLiveScoreCard, toProjectionRow, toStandingRow } from '@/lib/sportmicro/mappers';
import { fetchLiveMatches, fetchPlayerProjections, fetchWNBAStandings } from '@/lib/sportmicro';
import type { LiveScoreCard, ProjectionRow, StandingsRow } from '@/lib/sportmicro/mappers';

export async function LiveScoreTracker() {
  let liveMatches: LiveScoreCard[] = [];
  let standings: StandingsRow[] = [];
  let projections: ProjectionRow[] = [];
  let error: string | null = null;

  try {
    const [matchesData, standingsData, projectionData] = await Promise.all([
      fetchLiveMatches(),
      fetchWNBAStandings(),
      fetchPlayerProjections()
    ]);
    liveMatches = matchesData.map(toLiveScoreCard);
    standings = standingsData.map(toStandingRow);
    projections = projectionData.map(toProjectionRow);
  } catch (caught) {
    error = caught instanceof Error ? caught.message : 'The Sportmicro API is unavailable right now.';
  }

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8 rounded-3xl border border-white/10 bg-black/20 p-6 backdrop-blur">
        <p className="text-sm uppercase tracking-[0.3em] text-pink-300">Powered by Sportmicro</p>
        <h1 className="mt-3 text-3xl font-bold text-white sm:text-5xl">WNBA Live Score Tracker</h1>
        <p className="mt-4 max-w-3xl text-base text-slate-300">
          A developer-focused example of how to consume Sportmicro basketball data in a production-style Next.js app.
          This version emphasizes live match status, scores, and resilient API behavior.
        </p>
      </header>

      {error ? <ErrorBanner message={error} /> : null}

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <SectionCard title="Live games" description="Current WNBA games and score snapshots from the Sportmicro matches-live endpoint.">
          {liveMatches.length === 0 ? (
            <EmptyState title="No live games returned" body="Sportmicro did not return active live matches for the current request. Try again later or confirm your API access and league coverage." />
          ) : (
            <div className="grid gap-4">
              {liveMatches.map((match) => (
                <article key={match.id} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-sm text-pink-300">{match.status}</p>
                      <h3 className="mt-1 text-lg font-semibold text-white">{match.matchup}</h3>
                      <p className="mt-1 text-sm text-slate-400">Start time: {match.startTime}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs uppercase tracking-widest text-slate-400">Score</p>
                      <p className="mt-1 text-3xl font-bold text-white">
                        {match.awayScore} - {match.homeScore}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-slate-300">Event phase: {match.phaseLabel}</p>
                </article>
              ))}
            </div>
          )}
        </SectionCard>

        <SectionCard title="Standings" description="League table snapshot from Sportmicro standings. Filtered to total standings for the current API response.">
          {standings.length === 0 ? (
            <EmptyState title="No standings returned" body="The standings response was empty. That can happen when a league or season filter is too narrow or when the upstream data is unavailable." />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-white/10 text-slate-300">
                  <tr>
                    <th className="py-2 pr-4 font-medium">Pos</th>
                    <th className="py-2 pr-4 font-medium">Team</th>
                    <th className="py-2 pr-4 font-medium">Record</th>
                    <th className="py-2 pr-4 font-medium">Points</th>
                  </tr>
                </thead>
                <tbody>
                  {standings.map((row) => (
                    <tr key={row.id} className="border-b border-white/5 last:border-0">
                      <td className="py-3 pr-4 text-white">{row.position}</td>
                      <td className="py-3 pr-4 text-white">{row.teamName}</td>
                      <td className="py-3 pr-4 text-slate-300">{row.record}</td>
                      <td className="py-3 pr-4 text-slate-300">{row.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </SectionCard>
      </div>

      <div className="mt-6">
        <SectionCard title="Player projections" description="Upcoming match projections from Sportmicro. These are forecasts, not official statistics.">
          {projections.length === 0 ? (
            <EmptyState title="No projections returned" body="No player projections were available for the request. You can narrow the query by match, player, team, or season when you extend the client." />
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {projections.map((projection) => (
                <article key={projection.id} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                  <h3 className="text-lg font-semibold text-white">{projection.playerName}</h3>
                  <dl className="mt-3 space-y-2 text-sm text-slate-300">
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-400">Team</dt>
                      <dd>{projection.teamId}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-400">Match</dt>
                      <dd>{projection.matchId}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-400">Starts</dt>
                      <dd>{projection.startTimestamp}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          )}
        </SectionCard>
      </div>
    </main>
  );
}

function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-white/15 bg-white/5 p-6 text-sm text-slate-300">
      <p className="font-semibold text-white">{title}</p>
      <p className="mt-2 leading-6">{body}</p>
    </div>
  );
}
