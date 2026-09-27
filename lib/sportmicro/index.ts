import { SportmicroClient } from './client';
import type { SportmicroMatch, SportmicroPlayerProjection, SportmicroStandings } from './types';

export const sportmicroClient = new SportmicroClient({
  apiKey: process.env.SPORTMICRO_API_KEY
});

export async function fetchLiveMatches() {
  return sportmicroClient.get<SportmicroMatch[]>('/matches-live');
}

export async function fetchWNBAStandings(leagueId?: string, seasonId?: string) {
  return sportmicroClient.get<SportmicroStandings[]>('/standings', {
    league_id: leagueId,
    season_id: seasonId,
    type: 'total'
  });
}

export async function fetchPlayerProjections(matchId?: string) {
  return sportmicroClient.get<SportmicroPlayerProjection[]>('/player-projections', {
    match_id: matchId
  });
}
