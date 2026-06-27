export type GroupCode =
  | "A"
  | "B"
  | "C"
  | "D"
  | "E"
  | "F"
  | "G"
  | "H"
  | "I"
  | "J"
  | "K"
  | "L";

export type MatchStatus = "scheduled" | "live" | "finished";

export type HighlightTag =
  | "Decider"
  | "Rivalry"
  | "Knockout"
  | "Host Nation"
  | "Must Watch"
  | "Storyline";

export interface Team {
  id: string;
  name: string;
  shortName: string;
  flag: string;
  group: GroupCode;
  fifaRank: number;
  nickname: string;
  coach: string;
  starPlayer: string;
  historicNote: string;
  tacticalIdentity: string;
  watchFor: string;
}

export interface Standing {
  group: GroupCode;
  teamId: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
  status: "Qualified" | "In contention" | "At risk" | "Eliminated";
}

export interface Match {
  id: string;
  homeTeamId: string;
  awayTeamId: string;
  kickoff: string;
  venue: string;
  city: string;
  stage: string;
  group?: GroupCode;
  status: MatchStatus;
  highlights: HighlightTag[];
  importance: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: "Matchday" | "Travel" | "Ceremony" | "Knockout";
  venue?: string;
  city?: string;
  details: string;
}

export interface Venue {
  id: string;
  name: string;
  city: string;
  country: "Canada" | "Mexico" | "United States";
  capacity: number;
  note: string;
}

export interface Storyline {
  id: string;
  title: string;
  tag: string;
  body: string;
}

export interface TournamentData {
  generatedAt: string;
  sourceLabel: string;
  teams: Team[];
  standings: Standing[];
  matches: Match[];
  events: CalendarEvent[];
  venues: Venue[];
  storylines: Storyline[];
}
