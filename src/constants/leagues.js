export const LEAGUES = {
  'Premier League': { color: '#2563eb', code: 'PL' },
  'La Liga':        { color: '#d97706', code: 'PD' },
  'Serie A':        { color: '#16a34a', code: 'SA' },
  'Bundesliga':     { color: '#dc2626', code: 'BL1' },
  'Ligue 1':        { color: '#7c3aed', code: 'FL1' },
}

export const DEFAULT_LEAGUE_COLOR = '#6b7280'

export const getLeagueColor = (competition) =>
  LEAGUES[competition]?.color ?? DEFAULT_LEAGUE_COLOR
