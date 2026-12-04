'use client';

import { useEffect, useRef, useState } from 'react';

type Team = { code: string; city: string; name: string; color: string; record: string };
type Game = {
  id: string; away: Team; home: Team; score: [number, number];
  status: 'live' | 'final' | 'upcoming'; time: string; venue: string;
  quarters: [number[], number[]];
};

const teams: Record<string, Team> = {
  NYL: { code: 'NYL', city: 'New York', name: 'Liberty', color: '#73b9a3', record: '9–2' },
  LVA: { code: 'LVA', city: 'Las Vegas', name: 'Aces', color: '#b74545', record: '7–4' },
  IND: { code: 'IND', city: 'Indiana', name: 'Fever', color: '#d95235', record: '6–5' },
  SEA: { code: 'SEA', city: 'Seattle', name: 'Storm', color: '#59744b', record: '7–5' },
  MIN: { code: 'MIN', city: 'Minnesota', name: 'Lynx', color: '#477aa1', record: '8–3' },
  PHX: { code: 'PHX', city: 'Phoenix', name: 'Mercury', color: '#9161af', record: '5–6' },
  LAS: { code: 'LAS', city: 'Los Angeles', name: 'Sparks', color: '#b18926', record: '4–8' },
  CHI: { code: 'CHI', city: 'Chicago', name: 'Sky', color: '#59a6c0', record: '5–6' }
};

const initialGames: Game[] = [
  { id: 'liberty-aces', away: teams.NYL, home: teams.LVA, score: [78, 74], status: 'live', time: 'Q4 · 04:32', venue: 'Michelob ULTRA Arena', quarters: [[22, 19, 23, 14], [18, 24, 20, 12]] },
  { id: 'fever-storm', away: teams.IND, home: teams.SEA, score: [54, 58], status: 'live', time: 'Q3 · 07:18', venue: 'Climate Pledge Arena', quarters: [[23, 22, 9, 0], [25, 24, 9, 0]] },
  { id: 'lynx-mercury', away: teams.MIN, home: teams.PHX, score: [92, 85], status: 'final', time: 'Final', venue: 'PHX Arena', quarters: [[24, 22, 21, 25], [20, 25, 19, 21]] },
  { id: 'sparks-sky', away: teams.LAS, home: teams.CHI, score: [0, 0], status: 'upcoming', time: '10:00 PM ET', venue: 'Wintrust Arena', quarters: [[], []] }
];

const standings = [
  { team: teams.NYL, w: 9, l: 2, streak: 'W4' },
  { team: teams.MIN, w: 8, l: 3, streak: 'W2' },
  { team: teams.LVA, w: 7, l: 4, streak: 'W1' },
  { team: teams.SEA, w: 7, l: 5, streak: 'L1' },
  { team: teams.IND, w: 6, l: 5, streak: 'W2' },
  { team: teams.CHI, w: 5, l: 6, streak: 'L2' },
  { team: teams.PHX, w: 5, l: 6, streak: 'L1' },
  { team: teams.LAS, w: 4, l: 8, streak: 'W1' }
];

function Ball({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="2" /><path d="M4 24h40M24 4v40M10 10c17 1 27 11 28 28M38 10C21 11 11 21 10 38" stroke="currentColor" strokeWidth="2" /></svg>;
}

function Icon({ name }: { name: 'grid' | 'star' | 'arrow' | 'close' | 'search' | 'sun' | 'moon' }) {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === 'grid' && <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>}
    {name === 'star' && <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z" />}
    {name === 'arrow' && <path d="M5 12h14m-5-5 5 5-5 5" />}
    {name === 'close' && <path d="m6 6 12 12M6 18 18 6" />}
    {name === 'search' && <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></>}
    {name === 'sun' && <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>}
    {name === 'moon' && <path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z" />}
  </svg>;
}

function TeamMark({ team, large = false }: { team: Team; large?: boolean }) {
  return <span className={`team-mark ${large ? 'large' : ''}`} style={{ '--team-color': team.color } as React.CSSProperties}><span>{team.code === 'NYL' ? '♜' : team.code === 'LVA' ? '♠' : team.code === 'SEA' ? 'ϟ' : team.code === 'PHX' ? '☿' : team.code === 'CHI' ? '☁' : team.code.slice(0, 1)}</span></span>;
}

function GameDetails({ game, onClose }: { game: Game; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { dialog.current?.showModal(); }, []);
  return <dialog ref={dialog} className="game-dialog" onClose={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <button className="icon-button modal-close" onClick={onClose} aria-label="Close game details"><Icon name="close" /></button>
    <span className="eyebrow">SAMPLE GAME CENTER</span>
    <h2>{game.away.name} at {game.home.name}</h2>
    <p className="muted">{game.venue} · June 12, 2026</p>
    <div className="modal-matchup">
      <div><TeamMark team={game.away} large /><h3>{game.away.name}</h3><span>{game.away.record}</span></div>
      <div className="modal-score"><strong>{game.status === 'upcoming' ? 'VS' : `${game.score[0]} – ${game.score[1]}`}</strong><span className={game.status === 'live' ? 'live-text' : ''}>{game.time}</span></div>
      <div><TeamMark team={game.home} large /><h3>{game.home.name}</h3><span>{game.home.record}</span></div>
    </div>
    {game.status === 'upcoming' ? <div className="upcoming-note"><Ball /><p>Tip-off is coming.<br /><span>Quarter-by-quarter scores appear once a game begins.</span></p></div> :
      <div className="quarter-table"><table><caption>Quarter-by-quarter scoring</caption><thead><tr><th>Team</th>{[1, 2, 3, 4].map(q => <th key={q}>Q{q}</th>)}<th>Total</th></tr></thead><tbody>{[game.away, game.home].map((team, i) => <tr key={team.code}><th>{team.code}</th>{game.quarters[i].map((score, q) => <td key={q}>{score || '–'}</td>)}<td><b>{game.score[i]}</b></td></tr>)}</tbody></table></div>}
    <p className="dialog-disclaimer">Illustrative demo data. Not an actual game result or live feed.</p>
  </dialog>;
}

export function SampleScoreboard() {
  const [tab, setTab] = useState('Scores');
  const [filter, setFilter] = useState('All games');
  const [query, setQuery] = useState('');
  const [day, setDay] = useState(12);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [games, setGames] = useState(initialGames);
  const [selected, setSelected] = useState<string | null>(null);
  const [simulating, setSimulating] = useState(false);
  const [updates, setUpdates] = useState(0);
  const [storageReady, setStorageReady] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    setDarkMode(document.documentElement.dataset.theme === 'dark');
  }, []);

  const toggleTheme = () => {
    const nextDarkMode = !darkMode;
    setDarkMode(nextDarkMode);
    document.documentElement.dataset.theme = nextDarkMode ? 'dark' : 'light';
    try {
      localStorage.setItem('courtside-theme', nextDarkMode ? 'dark' : 'light');
    } catch { /* The theme still changes when browser storage is unavailable. */ }
  };

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem('courtside-favorites') || '[]');
      if (Array.isArray(saved)) setFavorites(saved.filter((id): id is string => typeof id === 'string'));
    } catch { /* Browser storage may be unavailable in private browsing. */ }
    setStorageReady(true);
  }, []);

  useEffect(() => {
    if (storageReady) {
      try { localStorage.setItem('courtside-favorites', JSON.stringify(favorites)); } catch { /* Favorites still work for this session when storage is unavailable. */ }
    }
  }, [favorites, storageReady]);

  useEffect(() => {
    if (!simulating) return;
    const interval = window.setInterval(() => {
      setUpdates(value => value + 1);
      setGames(current => current.map(game => {
        if (game.status !== 'live') return game;
        const score: [number, number] = [game.score[0] + 2, game.score[1]];
        const quarters: [number[], number[]] = [[...game.quarters[0]], [...game.quarters[1]]];
        quarters[0][game.id === 'liberty-aces' ? 3 : 2] += 2;
        return { ...game, score, quarters };
      }));
    }, 5000);
    return () => window.clearInterval(interval);
  }, [simulating]);

  const toggleFavorite = (id: string) => setFavorites(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  const filteredGames = (day === 12 ? games : []).filter(game =>
    (tab !== 'Favorites' || favorites.includes(game.id)) &&
    (filter === 'All games' || (filter === 'Live' && game.status === 'live') || (filter === 'Final' && game.status === 'final') || (filter === 'Upcoming' && game.status === 'upcoming')) &&
    `${game.away.city} ${game.away.name} ${game.home.city} ${game.home.name}`.toLowerCase().includes(query.toLowerCase())
  );
  const featured = games[0];
  const selectedGame = games.find(game => game.id === selected);

  return <div className="courtside">
    <header className="site-header">
      <a className="brand" href="/" aria-label="Courtside home"><span className="brand-ball"><Ball /></span>courtside<span className="brand-dot">.</span></a>
      <nav className="top-nav" aria-label="Main navigation">{['Scores', 'Standings', 'Favorites'].map(item => <button key={item} className={tab === item ? 'active' : ''} onClick={() => setTab(item)}>{item}{item === 'Favorites' && favorites.length > 0 && <span className="nav-count">{favorites.length}</span>}</button>)}</nav>
      <div className="header-actions">
        <div className="league-pill"><span /> WNBA <span className="league-season">2026 SEASON</span></div>
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Dark mode" aria-pressed={darkMode} title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}>
          <Icon name={darkMode ? 'sun' : 'moon'} />
          <span>{darkMode ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    </header>

    <main className="main-shell">
      <div className="page-heading"><div><p className="eyebrow"><span className="tiny-line" /> THE GAME. ALL IN ONE PLACE.</p><h1>Closer to the game<span>.</span></h1><p className="intro">Every bucket. Every comeback. Your courtside companion.</p></div><span className="sample-badge"><span /> INTERACTIVE DEMO</span></div>

      <section className="hero" aria-label="Featured sample matchup">
        <div className="hero-copy"><div className="hero-label"><span className="status-dot" /> FEATURED MATCHUP <span className="hero-label-divider">/</span> SAMPLE GAME</div><h2>Big stage.<br />Bigger energy.</h2><p>New York meets Las Vegas.<br />A heavyweight matchup, down to the wire.</p><button className="cream-button" onClick={() => setSelected(featured.id)}>Go to game center <Icon name="arrow" /></button></div>
        <div className="court-art" aria-hidden="true"><div className="court-rectangle" /><div className="court-center" /><div className="court-line" /><div className="court-key" /><Ball className="hero-ball" /></div>
        <div className="featured-score"><span className="on-air"><span className="status-dot" /> SIMULATED LIVE · {featured.time}</span><div className="featured-teams"><div><TeamMark team={featured.away} large /><span>NEW YORK</span><h3>Liberty</h3></div><div className="featured-numbers"><strong>{featured.score[0]}<i>:</i>{featured.score[1]}</strong><span>4TH QUARTER</span></div><div><TeamMark team={featured.home} large /><span>LAS VEGAS</span><h3>Aces</h3></div></div><div className="hero-location"><span>⌖</span> MICHELOB ULTRA ARENA <span>·</span> LAS VEGAS, NV</div></div>
      </section>

      <div className="dashboard-grid">
        <section className="score-section">
          <div className="section-top"><div className="section-title"><Icon name={tab === 'Favorites' ? 'star' : 'grid'} /><h2>{tab === 'Standings' ? 'League standings' : tab === 'Favorites' ? 'Your watchlist' : 'The scoreboard'}</h2><span className="small-count">{tab === 'Standings' ? '8 TEAMS' : `${filteredGames.length} GAMES`}</span></div><button className={`simulation-toggle ${simulating ? 'is-on' : ''}`} aria-pressed={simulating} onClick={() => setSimulating(value => !value)}><span className="toggle-track"><span /></span> Simulate scores</button></div>
          {tab === 'Standings' ? <div className="full-standings"><p className="muted standings-caption">Illustrative 2026 standings · sample data</p><table><thead><tr><th>#</th><th>Team</th><th>W</th><th>L</th><th>PCT</th><th>Streak</th></tr></thead><tbody>{standings.map(({ team, w, l, streak }, index) => <tr key={team.code}><td>{index + 1}</td><th><TeamMark team={team} /><span>{team.city} {team.name}</span></th><td>{w}</td><td>{l}</td><td>{(w / (w + l)).toFixed(3)}</td><td><span className={streak.startsWith('W') ? 'winning' : 'losing'}>{streak}</span></td></tr>)}</tbody></table></div> : <>
            <div className="date-strip"><button className="date-chevron" aria-label="Previous day" disabled={day === 10} onClick={() => setDay(value => value - 1)}>‹</button>{[10, 11, 12, 13, 14].map(date => <button key={date} className={`date-item ${day === date ? 'selected' : ''}`} aria-pressed={day === date} onClick={() => setDay(date)}><span>{['WED', 'THU', 'FRI', 'SAT', 'SUN'][date - 10]}</span><strong>JUN {date}</strong>{date === 12 && <i />}</button>)}<button className="date-chevron" aria-label="Next day" disabled={day === 14} onClick={() => setDay(value => value + 1)}>›</button></div>
            <div className="filter-row"><div className="game-filters" aria-label="Game status">{['All games', 'Live', 'Upcoming', 'Final'].map(item => <button key={item} aria-pressed={filter === item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item === 'Live' && <span className="status-dot" />}{item}{item === 'Live' && <span className="filter-count">2</span>}</button>)}</div><label className="search-box"><Icon name="search" /><input aria-label="Search teams" placeholder="Find a team" value={query} onChange={event => setQuery(event.target.value)} /></label></div>
            <div className="game-grid">{filteredGames.map(game => <article key={game.id} className={`game-card ${game.status === 'live' ? 'live-card' : ''}`}>
              <div className="game-card-top"><span className={`game-status ${game.status}`}>{game.status === 'live' && <span className="status-dot" />}{game.status === 'live' ? `LIVE · ${game.time}` : game.time}</span><button className={`favorite-button ${favorites.includes(game.id) ? 'saved' : ''}`} aria-label={`${favorites.includes(game.id) ? 'Unfollow' : 'Follow'} ${game.away.name} vs ${game.home.name}`} aria-pressed={favorites.includes(game.id)} onClick={() => toggleFavorite(game.id)}><Icon name="star" /></button></div>
              {[game.away, game.home].map((team, index) => <div className="team-row" key={team.code}><TeamMark team={team} /><div className="team-name"><span>{team.city}</span><strong>{team.name}</strong></div><span className="team-record">{team.record}</span><strong className={`team-score ${game.status !== 'upcoming' && game.score[index] > game.score[1 - index] ? 'leading' : ''}`}>{game.status === 'upcoming' ? '–' : game.score[index]}</strong></div>)}
              <div className="game-card-bottom"><span>{game.status === 'upcoming' ? 'Tip-off · Sample schedule' : game.status === 'final' ? 'Full-time · Sample result' : 'Sample feed · Not real-time'}</span><button onClick={() => setSelected(game.id)} aria-label={`View ${game.away.name} vs ${game.home.name} game details`}>Gamecast <Icon name="arrow" /></button></div>
            </article>)}</div>
            {filteredGames.length === 0 && <div className="empty-state"><Ball /><h3>{day !== 12 ? 'A little quiet on this court.' : tab === 'Favorites' ? 'Your courtside seats are waiting.' : 'No matchups found.'}</h3><p>{day !== 12 ? 'This demo has sample games on June 12. Come take a look.' : tab === 'Favorites' ? 'Star a matchup on the Scores tab to save it here.' : 'Try another team name or game filter.'}</p><button className="dark-button" onClick={() => { setDay(12); setFilter('All games'); setQuery(''); setTab('Scores'); }}>Show sample games <Icon name="arrow" /></button></div>}
          </>}
          <div className="feed-status" role="status"><span className={simulating ? 'status-dot' : 'neutral-dot'} />{simulating ? `Simulation running · ${updates} score updates · every 5 seconds` : 'Demo mode · Scores are illustrative, not live'}<span>ALL TIMES EASTERN</span></div>
        </section>

        <aside className="sidebar"><section className="standings-panel"><div className="aside-heading"><h2>League snapshot</h2><span>DEMO</span></div><div className="standings-subtitle">2026 regular season <span>W – L</span></div>{standings.slice(0, 5).map(({ team, w, l }, index) => <div className="standing-row" key={team.code}><span className="rank">{String(index + 1).padStart(2, '0')}</span><TeamMark team={team} /><strong>{team.name}</strong><span>{w} – {l}</span></div>)}<button className="text-link" onClick={() => setTab('Standings')}>View full standings <Icon name="arrow" /></button></section>
          <section className="courtside-note"><div className="note-icon"><Ball /></div><span className="eyebrow">MORE THAN A SCORE.</span><h2>Stay for<br />the whole game.</h2><p>Follow your favorite matchups. Explore the details. Never lose track of the action.</p><button onClick={() => setTab('Favorites')}>Build your watchlist <Icon name="arrow" /></button><span className="note-decoration" aria-hidden="true">↗</span></section>
        </aside>
      </div>
      <section className="demo-disclaimer"><span className="demo-icon">i</span><p><strong>A courtside preview, not a live feed.</strong> All games, scores, schedules, and standings on this page are fictional demo data. Explore the demo—no account or API key needed.</p><span>BUILT FOR THE GAME</span></section>
    </main>
    <footer className="site-footer"><a href="/" className="footer-brand"><Ball />courtside.</a><span>Independent demo. Not affiliated with the WNBA or its teams.</span><span>POWERED BY THE LOVE OF BASKETBALL <span className="footer-star">✳</span></span></footer>
    {selectedGame && <GameDetails game={selectedGame} onClose={() => setSelected(null)} />}
  </div>;
}
