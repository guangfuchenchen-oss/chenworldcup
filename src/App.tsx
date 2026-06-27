import {
  CalendarDays,
  Clock,
  Filter,
  MapPin,
  Moon,
  Search,
  Shield,
  Sparkles,
  Star,
  Sun,
  Trophy,
  Zap
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { loadTournamentData } from "./services/tournamentData";
import type { GroupCode, HighlightTag, Match, Team, TournamentData } from "./types";

const groupOrder: GroupCode[] = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];

const tagTone: Record<HighlightTag, string> = {
  Decider: "tone-red",
  Rivalry: "tone-amber",
  Knockout: "tone-blue",
  "Host Nation": "tone-green",
  "Must Watch": "tone-purple",
  Storyline: "tone-slate"
};

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short"
  }).format(new Date(value));
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric"
  }).format(new Date(value));
}

function getCountdown(value: string) {
  const diff = new Date(value).getTime() - Date.now();
  if (diff <= 0) return "Now";
  const hours = Math.floor(diff / 3_600_000);
  const days = Math.floor(hours / 24);
  const remainingHours = hours % 24;
  if (days > 0) return `${days}d ${remainingHours}h`;
  return `${Math.max(1, hours)}h`;
}

function buildTeamMap(teams: Team[]) {
  return new Map(teams.map((team) => [team.id, team]));
}

function MatchCard({
  match,
  teamMap,
  compact = false
}: {
  match: Match;
  teamMap: Map<string, Team>;
  compact?: boolean;
}) {
  const home = teamMap.get(match.homeTeamId);
  const away = teamMap.get(match.awayTeamId);

  if (!home || !away) return null;

  return (
    <article className={`match-card ${compact ? "compact" : ""}`}>
      <div className="match-topline">
        <span>{match.stage}</span>
        <span>{formatDateTime(match.kickoff)}</span>
      </div>
      <div className="match-teams" aria-label={`${home.name} versus ${away.name}`}>
        <span>
          <strong>{home.flag}</strong> {home.shortName}
        </span>
        <em>vs</em>
        <span>
          <strong>{away.flag}</strong> {away.shortName}
        </span>
      </div>
      <div className="match-meta">
        <MapPin size={15} aria-hidden="true" />
        <span>
          {match.venue}, {match.city}
        </span>
      </div>
      <p>{match.importance}</p>
      <div className="tag-row">
        {match.highlights.map((tag) => (
          <span className={`tag ${tagTone[tag]}`} key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function App() {
  const [data, setData] = useState<TournamentData | null>(null);
  const [query, setQuery] = useState("");
  const [groupFilter, setGroupFilter] = useState<GroupCode | "All">("All");
  const [dateFilter, setDateFilter] = useState("All");
  const [favoriteTeamId, setFavoriteTeamId] = useState("usa");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    loadTournamentData().then(setData);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
  }, [darkMode]);

  const teamMap = useMemo(() => buildTeamMap(data?.teams ?? []), [data?.teams]);

  const nextMatches = useMemo(
    () =>
      [...(data?.matches ?? [])]
        .filter((match) => match.status !== "finished")
        .sort((a, b) => new Date(a.kickoff).getTime() - new Date(b.kickoff).getTime()),
    [data?.matches]
  );

  const availableDates = useMemo(
    () => Array.from(new Set((data?.matches ?? []).map((match) => formatDate(match.kickoff)))),
    [data?.matches]
  );

  const filteredMatches = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return (data?.matches ?? []).filter((match) => {
      const home = teamMap.get(match.homeTeamId);
      const away = teamMap.get(match.awayTeamId);
      const names = `${home?.name ?? ""} ${away?.name ?? ""} ${match.city} ${match.venue} ${match.stage}`.toLowerCase();
      const groupMatches = groupFilter === "All" || match.group === groupFilter || home?.group === groupFilter || away?.group === groupFilter;
      const dateMatches = dateFilter === "All" || formatDate(match.kickoff) === dateFilter;
      const queryMatches = !normalizedQuery || names.includes(normalizedQuery);
      return groupMatches && dateMatches && queryMatches;
    });
  }, [data?.matches, dateFilter, groupFilter, query, teamMap]);

  const filteredTeams = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return (data?.teams ?? []).filter((team) => {
      const queryBlob = `${team.name} ${team.nickname} ${team.coach} ${team.starPlayer} ${team.watchFor}`.toLowerCase();
      const groupMatches = groupFilter === "All" || team.group === groupFilter;
      const queryMatches = !normalizedQuery || queryBlob.includes(normalizedQuery);
      return groupMatches && queryMatches;
    });
  }, [data?.teams, groupFilter, query]);

  const favoriteTeam = teamMap.get(favoriteTeamId);
  const favoriteMatches = nextMatches.filter((match) => match.homeTeamId === favoriteTeamId || match.awayTeamId === favoriteTeamId);
  const nextMatch = nextMatches[0];

  if (!data) {
    return (
      <main className="loading-shell">
        <Trophy size={38} aria-hidden="true" />
        <span>Loading tournament command center...</span>
      </main>
    );
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#overview" aria-label="World Cup 2026 overview">
          <Trophy size={26} aria-hidden="true" />
          <span>World Cup 2026</span>
        </a>
        <nav aria-label="Page sections">
          <a href="#matches">Matches</a>
          <a href="#tables">Tables</a>
          <a href="#calendar">Calendar</a>
          <a href="#teams">Teams</a>
        </nav>
        <button className="icon-button" type="button" onClick={() => setDarkMode((value) => !value)} aria-label="Toggle color theme">
          {darkMode ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
        </button>
      </header>

      <section className="hero" id="overview">
        <div className="hero-copy">
          <span className="eyebrow">
            <Sparkles size={16} aria-hidden="true" />
            Pitch-side tournament command center
          </span>
          <h1>Every fixture, table, storyline, and danger game in one scan.</h1>
          <p>
            Track the knockout pulse, local kickoff times, group-table pressure, venue context, and team-level clues in a match-day interface built around pitch green, chalk white, and floodlight gold.
          </p>
          <div className="hero-actions">
            <a className="primary-link" href="#matches">
              <Zap size={17} aria-hidden="true" />
              Next matches
            </a>
            <a className="secondary-link" href="#watchlist">
              <Star size={17} aria-hidden="true" />
              Games to watch
            </a>
          </div>
        </div>

        <aside className="next-panel" aria-label="Next match countdown">
          <div>
            <span className="panel-label">Next kickoff</span>
            <strong>{nextMatch ? getCountdown(nextMatch.kickoff) : "TBD"}</strong>
          </div>
          {nextMatch ? <MatchCard match={nextMatch} teamMap={teamMap} compact /> : <p>No scheduled matches available.</p>}
        </aside>
      </section>

      <section className="control-band" aria-label="Tournament filters">
        <label className="search-field">
          <Search size={18} aria-hidden="true" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search team, player, venue, storyline" />
        </label>
        <label>
          <Filter size={17} aria-hidden="true" />
          <select value={groupFilter} onChange={(event) => setGroupFilter(event.target.value as GroupCode | "All")}>
            <option value="All">All groups</option>
            {groupOrder.map((group) => (
              <option key={group} value={group}>
                Group {group}
              </option>
            ))}
          </select>
        </label>
        <label>
          <CalendarDays size={17} aria-hidden="true" />
          <select value={dateFilter} onChange={(event) => setDateFilter(event.target.value)}>
            <option value="All">All dates</option>
            {availableDates.map((date) => (
              <option key={date} value={date}>
                {date}
              </option>
            ))}
          </select>
        </label>
        <label>
          <Shield size={17} aria-hidden="true" />
          <select value={favoriteTeamId} onChange={(event) => setFavoriteTeamId(event.target.value)}>
            {data.teams.map((team) => (
              <option key={team.id} value={team.id}>
                {team.flag} {team.name}
              </option>
            ))}
          </select>
        </label>
      </section>

      <section className="snapshot-grid" aria-label="Tournament snapshot">
        <div>
          <span className="stat-value">{data.teams.length}</span>
          <span className="stat-label">Tracked teams</span>
        </div>
        <div>
          <span className="stat-value">{data.matches.length}</span>
          <span className="stat-label">Upcoming fixtures</span>
        </div>
        <div>
          <span className="stat-value">{data.venues.length}</span>
          <span className="stat-label">Venue notes</span>
        </div>
        <div>
          <span className="stat-value">{data.sourceLabel}</span>
          <span className="stat-label">Data source</span>
        </div>
      </section>

      <section className="section" id="matches">
        <div className="section-heading">
          <span className="eyebrow">
            <Clock size={16} aria-hidden="true" />
            Upcoming matches
          </span>
          <h2>Kickoffs to plan around</h2>
        </div>
        <div className="match-grid">
          {filteredMatches.map((match) => (
            <MatchCard key={match.id} match={match} teamMap={teamMap} />
          ))}
        </div>
      </section>

      <section className="section split-section" id="tables">
        <div className="section-heading">
          <span className="eyebrow">
            <Trophy size={16} aria-hidden="true" />
            Current tables
          </span>
          <h2>Group pressure at a glance</h2>
        </div>
        <div className="tables-grid">
          {groupOrder
            .filter((group) => data.standings.some((standing) => standing.group === group))
            .map((group) => {
              const rows = data.standings
                .filter((standing) => standing.group === group)
                .sort((a, b) => b.points - a.points || b.goalsFor - b.goalsAgainst - (a.goalsFor - a.goalsAgainst));
              return (
                <article className="table-card" key={group}>
                  <h3>Group {group}</h3>
                  <div className="table-scroll">
                    <table>
                      <thead>
                        <tr>
                          <th>Team</th>
                          <th>P</th>
                          <th>W</th>
                          <th>D</th>
                          <th>L</th>
                          <th>GD</th>
                          <th>Pts</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((row) => {
                          const team = teamMap.get(row.teamId);
                          const gd = row.goalsFor - row.goalsAgainst;
                          return (
                            <tr key={row.teamId}>
                              <td>
                                {team?.flag} {team?.shortName}
                              </td>
                              <td>{row.played}</td>
                              <td>{row.wins}</td>
                              <td>{row.draws}</td>
                              <td>{row.losses}</td>
                              <td>{gd > 0 ? `+${gd}` : gd}</td>
                              <td>
                                <strong>{row.points}</strong>
                              </td>
                              <td>
                                <span className="status-pill">{row.status}</span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </article>
              );
            })}
        </div>
      </section>

      <section className="section calendar-layout" id="calendar">
        <div className="section-heading">
          <span className="eyebrow">
            <CalendarDays size={16} aria-hidden="true" />
            Calendar
          </span>
          <h2>Matchdays and tournament moments</h2>
        </div>
        <div className="timeline">
          {data.events.map((event) => (
            <article className="timeline-item" key={event.id}>
              <time>{formatDateTime(event.date)}</time>
              <div>
                <span className="tag tone-blue">{event.type}</span>
                <h3>{event.title}</h3>
                <p>{event.details}</p>
                {event.venue ? (
                  <span className="inline-meta">
                    <MapPin size={14} aria-hidden="true" />
                    {event.venue}, {event.city}
                  </span>
                ) : null}
              </div>
            </article>
          ))}
        </div>
        <div className="venue-list">
          <h3>Venue signals</h3>
          {data.venues.map((venue) => (
            <article key={venue.id}>
              <strong>{venue.name}</strong>
              <span>
                {venue.city}, {venue.country} · {venue.capacity.toLocaleString()} seats
              </span>
              <p>{venue.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="teams">
        <div className="section-heading">
          <span className="eyebrow">
            <Shield size={16} aria-hidden="true" />
            Team tidbits
          </span>
          <h2>Quick scouting notes</h2>
        </div>
        <div className="team-grid">
          {filteredTeams.map((team) => (
            <article className={`team-card ${team.id === favoriteTeamId ? "favorite" : ""}`} key={team.id}>
              <div className="team-card-top">
                <span className="flag">{team.flag}</span>
                <div>
                  <h3>{team.name}</h3>
                  <span>
                    Group {team.group} · FIFA rank {team.fifaRank}
                  </span>
                </div>
                <button type="button" className="star-button" onClick={() => setFavoriteTeamId(team.id)} aria-label={`Pin ${team.name}`}>
                  <Star size={18} fill={team.id === favoriteTeamId ? "currentColor" : "none"} aria-hidden="true" />
                </button>
              </div>
              <dl>
                <div>
                  <dt>Nickname</dt>
                  <dd>{team.nickname}</dd>
                </div>
                <div>
                  <dt>Coach</dt>
                  <dd>{team.coach}</dd>
                </div>
                <div>
                  <dt>Star</dt>
                  <dd>{team.starPlayer}</dd>
                </div>
              </dl>
              <p>{team.historicNote}</p>
              <p>
                <strong>Style:</strong> {team.tacticalIdentity}
              </p>
              <p>
                <strong>Watch for:</strong> {team.watchFor}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section watchlist" id="watchlist">
        <div className="section-heading">
          <span className="eyebrow">
            <Star size={16} aria-hidden="true" />
            Games to watch
          </span>
          <h2>High-leverage fixtures and storylines</h2>
        </div>
        <div className="watch-grid">
          <div className="watch-column">
            <h3>{favoriteTeam ? `${favoriteTeam.flag} ${favoriteTeam.name} tracker` : "Favorite tracker"}</h3>
            {favoriteMatches.length ? (
              favoriteMatches.map((match) => <MatchCard key={match.id} match={match} teamMap={teamMap} compact />)
            ) : (
              <p className="empty-state">No upcoming favorite-team matches in the current data.</p>
            )}
          </div>
          <div className="watch-column">
            <h3>Storylines</h3>
            {data.storylines.map((storyline) => (
              <article className="story-card" key={storyline.id}>
                <span className="tag tone-amber">{storyline.tag}</span>
                <h4>{storyline.title}</h4>
                <p>{storyline.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
