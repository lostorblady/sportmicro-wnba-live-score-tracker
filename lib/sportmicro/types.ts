export type ApiErrorShape = {
  message: string;
  status: number;
  details?: unknown;
};

export type MatchStatus =
  | 'canceled'
  | 'delayed'
  | 'endure'
  | 'finished'
  | 'interrupted'
  | 'live'
  | 'notplayed'
  | 'postponed'
  | 'suspended'
  | 'upcoming'
  | string;

export type SportmicroMatch = {
  id?: string;
  start_time?: string;
  status_type?: MatchStatus;
  home_team_id?: string;
  away_team_id?: string;
  home_team_name?: string;
  away_team_name?: string;
  home_team_score?: number | string | null;
  away_team_score?: number | string | null;
  current?: string | null;
  display?: string | null;
  period1?: string | number | null;
  period2?: string | number | null;
  period3?: string | number | null;
  period4?: string | number | null;
  overtime?: string | number | null;
  point?: string | number | null;
  series?: string | number | null;
  extra1?: string | number | null;
  extra2?: string | number | null;
};

export type SportmicroStandings = {
  id?: string;
  team_id?: string;
  team_name?: string;
  season_id?: string;
  league_id?: string;
  type?: 'home' | 'away' | 'total' | string;
  position?: number | string | null;
  played?: number | string | null;
  wins?: number | string | null;
  losses?: number | string | null;
  points?: number | string | null;
};

export type SportmicroPlayerProjection = {
  id?: string;
  player_id?: string;
  player_name?: string;
  team_id?: string;
  match_id?: string;
  start_timestamp?: string;
  projected_statistics?: Record<string, number | string | null>;
  projected_statistics_low?: Record<string, number | string | null>;
  projected_statistics_high?: Record<string, number | string | null>;
};
