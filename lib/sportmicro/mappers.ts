import type { SportmicroMatch, SportmicroPlayerProjection, SportmicroStandings } from './types';

export type LiveScoreCard = {
  id: string;
  matchup: string;
  status: string;
  homeScore: string;
  awayScore: string;
  startTime: string;
  phaseLabel: string;
};

export type StandingsRow = {
  id: string;
  teamName: string;
  position: string;
  record: string;
  points: string;
};

export type ProjectionRow = {
  id: string;
  playerName: string;
  teamId: string;
  matchId: string;
  startTimestamp: string;
};

const formatValue = (value: unknown) => (value === null || value === undefined || value === '' ? '—' : String(value));

export function toLiveScoreCard(match: SportmicroMatch): LiveScoreCard {
  const homeScore = formatValue(match.home_team_score);
  const awayScore = formatValue(match.away_team_score);
  return {
    id: formatValue(match.id),
    matchup: `${formatValue(match.away_team_name ?? match.away_team_id)} at ${formatValue(match.home_team_name ?? match.home_team_id)}`,
    status: formatValue(match.status_type),
    homeScore,
    awayScore,
    startTime: formatValue(match.start_time),
    phaseLabel: formatValue(match.display ?? match.current)
  };
}

export function toStandingRow(row: SportmicroStandings): StandingsRow {
  return {
    id: formatValue(row.id),
    teamName: formatValue(row.team_name ?? row.team_id),
    position: formatValue(row.position),
    record: `${formatValue(row.wins)}-${formatValue(row.losses)}`,
    points: formatValue(row.points)
  };
}

export function toProjectionRow(row: SportmicroPlayerProjection): ProjectionRow {
  return {
    id: formatValue(row.id),
    playerName: formatValue(row.player_name ?? row.player_id),
    teamId: formatValue(row.team_id),
    matchId: formatValue(row.match_id),
    startTimestamp: formatValue(row.start_timestamp)
  };
}
