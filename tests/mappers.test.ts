import test from 'node:test';
import assert from 'node:assert/strict';
import { toLiveScoreCard, toProjectionRow, toStandingRow } from '../lib/sportmicro/mappers.ts';

test('toLiveScoreCard creates readable matchup and score fields', () => {
  const card = toLiveScoreCard({
    id: 'm1',
    away_team_name: 'Sky',
    home_team_name: 'Lynx',
    away_team_score: 71,
    home_team_score: 74,
    status_type: 'live',
    start_time: '2026-01-01T20:00:00Z',
    display: 'Q4'
  });

  assert.equal(card.matchup, 'Sky at Lynx');
  assert.equal(card.homeScore, '74');
  assert.equal(card.awayScore, '71');
  assert.equal(card.phaseLabel, 'Q4');
});

test('toStandingRow and toProjectionRow format null-safe values', () => {
  const standing = toStandingRow({ team_name: 'Aces', wins: 10, losses: 2, points: 20, position: 1 });
  const projection = toProjectionRow({ player_name: 'Player', team_id: 't1', match_id: 'm1', start_timestamp: 'soon' });

  assert.equal(standing.record, '10-2');
  assert.equal(standing.teamName, 'Aces');
  assert.equal(projection.playerName, 'Player');
  assert.equal(projection.matchId, 'm1');
});
