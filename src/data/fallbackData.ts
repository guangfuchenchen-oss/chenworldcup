import type { Match, Standing, Team, TournamentData, Venue } from "../types";

const teams: Team[] = [
  {
    id: "canada",
    name: "Canada",
    shortName: "CAN",
    flag: "🇨🇦",
    group: "A",
    fifaRank: 48,
    nickname: "Les Rouges",
    coach: "Jesse Marsch",
    starPlayer: "Alphonso Davies",
    historicNote: "Co-hosting gives Canada a rare chance to turn energy from the stands into group-stage momentum.",
    tacticalIdentity: "Direct wide attacks, early pressure, and full-backs who can turn defense into transition.",
    watchFor: "Davies changing the rhythm with one carry from deep."
  },
  {
    id: "mexico",
    name: "Mexico",
    shortName: "MEX",
    flag: "🇲🇽",
    group: "A",
    fifaRank: 15,
    nickname: "El Tri",
    coach: "Jaime Lozano",
    starPlayer: "Santiago Gimenez",
    historicNote: "Mexico has made a habit of escaping groups, but the leap into the late rounds remains the great chase.",
    tacticalIdentity: "Possession-heavy spells, aggressive full-backs, and quick combinations around the box.",
    watchFor: "How quickly the front line converts crowd pressure into shots."
  },
  {
    id: "netherlands",
    name: "Netherlands",
    shortName: "NED",
    flag: "🇳🇱",
    group: "A",
    fifaRank: 7,
    nickname: "Oranje",
    coach: "Ronald Koeman",
    starPlayer: "Virgil van Dijk",
    historicNote: "Few nations carry more World Cup near-miss history than the Dutch.",
    tacticalIdentity: "Structured build-up, elite center-back passing, and fast switches into the channels.",
    watchFor: "Set-piece pressure and Van Dijk controlling game state."
  },
  {
    id: "japan",
    name: "Japan",
    shortName: "JPN",
    flag: "🇯🇵",
    group: "A",
    fifaRank: 18,
    nickname: "Samurai Blue",
    coach: "Hajime Moriyasu",
    starPlayer: "Takefusa Kubo",
    historicNote: "Japan keeps arriving as a disciplined tournament side that can punish elite opponents.",
    tacticalIdentity: "Compact defending, quick rotations, and sharp technical counters.",
    watchFor: "Second-half tactical shifts that flip the tempo."
  },
  {
    id: "usa",
    name: "United States",
    shortName: "USA",
    flag: "🇺🇸",
    group: "B",
    fifaRank: 11,
    nickname: "USMNT",
    coach: "Gregg Berhalter",
    starPlayer: "Christian Pulisic",
    historicNote: "A home World Cup puts the youngest golden-generation talk under bright lights.",
    tacticalIdentity: "High-energy midfield pressing and vertical attacks through wide forwards.",
    watchFor: "Whether Pulisic gets enough touches between the lines."
  },
  {
    id: "brazil",
    name: "Brazil",
    shortName: "BRA",
    flag: "🇧🇷",
    group: "B",
    fifaRank: 5,
    nickname: "Selecao",
    coach: "Dorival Junior",
    starPlayer: "Vinicius Junior",
    historicNote: "Brazil still measures every tournament against the standard of its five stars.",
    tacticalIdentity: "One-v-one wing play, waves of runners, and dangerous broken-field attacks.",
    watchFor: "Vinicius forcing defenses to tilt and opening central lanes."
  },
  {
    id: "morocco",
    name: "Morocco",
    shortName: "MAR",
    flag: "🇲🇦",
    group: "B",
    fifaRank: 13,
    nickname: "Atlas Lions",
    coach: "Walid Regragui",
    starPlayer: "Achraf Hakimi",
    historicNote: "The 2022 semifinal run changed expectations for African contenders.",
    tacticalIdentity: "Patient defensive shape, explosive full-back outlets, and calm penalty-box defending.",
    watchFor: "Hakimi stretching the field at exactly the right moments."
  },
  {
    id: "korea",
    name: "Korea Republic",
    shortName: "KOR",
    flag: "🇰🇷",
    group: "B",
    fifaRank: 23,
    nickname: "Taegeuk Warriors",
    coach: "Hong Myung-bo",
    starPlayer: "Son Heung-min",
    historicNote: "Korea's tournament identity blends relentless running with moments of ruthless finishing.",
    tacticalIdentity: "Compact midfield lines and quick counters into Son's diagonal runs.",
    watchFor: "Late surges when opponents start to tire."
  },
  {
    id: "argentina",
    name: "Argentina",
    shortName: "ARG",
    flag: "🇦🇷",
    group: "C",
    fifaRank: 1,
    nickname: "La Albiceleste",
    coach: "Lionel Scaloni",
    starPlayer: "Lionel Messi",
    historicNote: "The defending champions arrive with a squad that learned how to suffer and win.",
    tacticalIdentity: "Game control through midfield patience, compact defending, and sudden final-third acceleration.",
    watchFor: "How opponents choose to defend the zone around Messi."
  },
  {
    id: "germany",
    name: "Germany",
    shortName: "GER",
    flag: "🇩🇪",
    group: "C",
    fifaRank: 10,
    nickname: "Die Mannschaft",
    coach: "Julian Nagelsmann",
    starPlayer: "Jamal Musiala",
    historicNote: "Germany's World Cup floor is historically high, even when recent tournaments have been uneven.",
    tacticalIdentity: "Positional rotations, midfield overloads, and sharp pressure after losing the ball.",
    watchFor: "Musiala receiving on the half-turn against packed midfields."
  },
  {
    id: "senegal",
    name: "Senegal",
    shortName: "SEN",
    flag: "🇸🇳",
    group: "C",
    fifaRank: 17,
    nickname: "Lions of Teranga",
    coach: "Aliou Cisse",
    starPlayer: "Sadio Mane",
    historicNote: "Senegal combines continental pedigree with a squad built for knockout football.",
    tacticalIdentity: "Athletic duels, powerful counters, and resilient defending in pressure moments.",
    watchFor: "How quickly Mane turns half-chances into panic."
  },
  {
    id: "australia",
    name: "Australia",
    shortName: "AUS",
    flag: "🇦🇺",
    group: "C",
    fifaRank: 24,
    nickname: "Socceroos",
    coach: "Graham Arnold",
    starPlayer: "Mathew Ryan",
    historicNote: "Australia often makes opponents earn every inch of tournament progress.",
    tacticalIdentity: "Organized blocks, physical set pieces, and brave goalkeeping.",
    watchFor: "Set-piece routines that turn low possession into real threat."
  },
  {
    id: "france",
    name: "France",
    shortName: "FRA",
    flag: "🇫🇷",
    group: "D",
    fifaRank: 2,
    nickname: "Les Bleus",
    coach: "Didier Deschamps",
    starPlayer: "Kylian Mbappe",
    historicNote: "France has become the modern benchmark for tournament depth.",
    tacticalIdentity: "Compact pragmatism, elite transition speed, and devastating left-sided attacks.",
    watchFor: "Mbappe attacking space before the back line can reset."
  },
  {
    id: "england",
    name: "England",
    shortName: "ENG",
    flag: "🏴",
    group: "D",
    fifaRank: 4,
    nickname: "Three Lions",
    coach: "Gareth Southgate",
    starPlayer: "Jude Bellingham",
    historicNote: "England's recent consistency has raised the question from hope to expectation.",
    tacticalIdentity: "Controlled possession, strong rest defense, and late runs from midfield.",
    watchFor: "Bellingham deciding when to become a second striker."
  },
  {
    id: "nigeria",
    name: "Nigeria",
    shortName: "NGA",
    flag: "🇳🇬",
    group: "D",
    fifaRank: 31,
    nickname: "Super Eagles",
    coach: "Finidi George",
    starPlayer: "Victor Osimhen",
    historicNote: "Nigeria's best tournament sides have always carried speed and swagger.",
    tacticalIdentity: "Vertical service into power forwards and fast support from wide areas.",
    watchFor: "Osimhen turning direct balls into sustained pressure."
  },
  {
    id: "colombia",
    name: "Colombia",
    shortName: "COL",
    flag: "🇨🇴",
    group: "D",
    fifaRank: 12,
    nickname: "Los Cafeteros",
    coach: "Nestor Lorenzo",
    starPlayer: "Luis Diaz",
    historicNote: "Colombia's best teams bring rhythm, color, and fearless attacking expression.",
    tacticalIdentity: "Creative wing play, quick third-man combinations, and energetic pressing bursts.",
    watchFor: "Luis Diaz isolations on either flank."
  }
];

const standings: Standing[] = teams.map((team, index) => {
  const groupSlot = index % 4;
  const presets = [
    { played: 2, wins: 2, draws: 0, losses: 0, goalsFor: 5, goalsAgainst: 1, points: 6, status: "Qualified" },
    { played: 2, wins: 1, draws: 0, losses: 1, goalsFor: 3, goalsAgainst: 3, points: 3, status: "In contention" },
    { played: 2, wins: 0, draws: 1, losses: 1, goalsFor: 2, goalsAgainst: 3, points: 1, status: "At risk" },
    { played: 2, wins: 0, draws: 1, losses: 1, goalsFor: 1, goalsAgainst: 4, points: 1, status: "At risk" }
  ] as const;
  return {
    group: team.group,
    teamId: team.id,
    ...presets[groupSlot]
  };
});

const matches: Match[] = [
  {
    id: "m1",
    homeTeamId: "usa",
    awayTeamId: "brazil",
    kickoff: "2026-06-28T00:00:00+08:00",
    venue: "MetLife Stadium",
    city: "New York/New Jersey",
    stage: "Round of 32",
    status: "scheduled",
    highlights: ["Knockout", "Host Nation", "Must Watch"],
    importance: "A host-nation knockout test against a tournament heavyweight."
  },
  {
    id: "m2",
    homeTeamId: "argentina",
    awayTeamId: "senegal",
    kickoff: "2026-06-28T03:00:00+08:00",
    venue: "AT&T Stadium",
    city: "Dallas",
    stage: "Round of 32",
    status: "scheduled",
    highlights: ["Knockout", "Storyline"],
    importance: "Defending champions meet one of Africa's most complete tournament teams."
  },
  {
    id: "m3",
    homeTeamId: "france",
    awayTeamId: "colombia",
    kickoff: "2026-06-29T00:00:00+08:00",
    venue: "Mercedes-Benz Stadium",
    city: "Atlanta",
    stage: "Round of 32",
    status: "scheduled",
    highlights: ["Knockout", "Must Watch"],
    importance: "Mbappe's transition threat against Colombia's wide creativity."
  },
  {
    id: "m4",
    homeTeamId: "mexico",
    awayTeamId: "netherlands",
    kickoff: "2026-06-29T03:00:00+08:00",
    venue: "Estadio Azteca",
    city: "Mexico City",
    stage: "Round of 32",
    status: "scheduled",
    highlights: ["Knockout", "Host Nation", "Rivalry"],
    importance: "A co-host at the Azteca against a European side built for control."
  },
  {
    id: "m5",
    homeTeamId: "england",
    awayTeamId: "nigeria",
    kickoff: "2026-06-30T00:00:00+08:00",
    venue: "SoFi Stadium",
    city: "Los Angeles",
    stage: "Round of 32",
    status: "scheduled",
    highlights: ["Knockout", "Storyline"],
    importance: "England's possession structure against Nigeria's direct forward power."
  },
  {
    id: "m6",
    homeTeamId: "canada",
    awayTeamId: "japan",
    kickoff: "2026-06-30T03:00:00+08:00",
    venue: "BC Place",
    city: "Vancouver",
    stage: "Round of 32",
    status: "scheduled",
    highlights: ["Knockout", "Host Nation", "Decider"],
    importance: "Canada's pace meets Japan's discipline in a tactical contrast."
  },
  {
    id: "m7",
    homeTeamId: "germany",
    awayTeamId: "australia",
    kickoff: "2026-07-01T00:00:00+08:00",
    venue: "Lincoln Financial Field",
    city: "Philadelphia",
    stage: "Round of 32",
    status: "scheduled",
    highlights: ["Knockout"],
    importance: "Germany's rotations against Australia's set-piece resilience."
  },
  {
    id: "m8",
    homeTeamId: "morocco",
    awayTeamId: "korea",
    kickoff: "2026-07-01T03:00:00+08:00",
    venue: "Lumen Field",
    city: "Seattle",
    stage: "Round of 32",
    status: "scheduled",
    highlights: ["Knockout", "Must Watch"],
    importance: "Two disciplined, counter-capable teams with elite wide threats."
  }
];

const venues: Venue[] = [
  {
    id: "metlife",
    name: "MetLife Stadium",
    city: "New York/New Jersey",
    country: "United States",
    capacity: 82500,
    note: "Set to host the final and built for massive neutral-stage drama."
  },
  {
    id: "azteca",
    name: "Estadio Azteca",
    city: "Mexico City",
    country: "Mexico",
    capacity: 87500,
    note: "One of football's great World Cup cathedrals."
  },
  {
    id: "bc-place",
    name: "BC Place",
    city: "Vancouver",
    country: "Canada",
    capacity: 54500,
    note: "A loud indoor setting that can make transition-heavy games feel frantic."
  },
  {
    id: "sofi",
    name: "SoFi Stadium",
    city: "Los Angeles",
    country: "United States",
    capacity: 70240,
    note: "A showpiece venue with big-game energy."
  }
];

export const fallbackData: TournamentData = {
  generatedAt: "2026-06-27T08:00:00+08:00",
  sourceLabel: "Curated fallback snapshot",
  teams,
  standings,
  matches,
  events: [
    {
      id: "e1",
      title: "Round of 32 opens",
      date: "2026-06-28T00:00:00+08:00",
      type: "Knockout",
      venue: "MetLife Stadium",
      city: "New York/New Jersey",
      details: "The bracket begins with host-nation pressure and little margin for slow starts."
    },
    {
      id: "e2",
      title: "Co-host spotlight night",
      date: "2026-06-29T03:00:00+08:00",
      type: "Matchday",
      venue: "Estadio Azteca",
      city: "Mexico City",
      details: "Mexico gets a high-noise home stage against a European heavyweight."
    },
    {
      id: "e3",
      title: "Travel reset window",
      date: "2026-07-02T12:00:00+08:00",
      type: "Travel",
      details: "Teams balance recovery, climate changes, and scouting as the bracket compresses."
    },
    {
      id: "e4",
      title: "Quarterfinal buildup",
      date: "2026-07-09T20:00:00+08:00",
      type: "Ceremony",
      details: "Media day, captain briefings, and final tactical sessions before the last-eight games."
    }
  ],
  venues,
  storylines: [
    {
      id: "s1",
      title: "Hosts under the microscope",
      tag: "Pressure",
      body: "Canada, Mexico, and the United States each carry a different kind of home expectation, from first-statement energy to deep-run ambition."
    },
    {
      id: "s2",
      title: "Transition teams are dangerous",
      tag: "Tactics",
      body: "With travel and heat affecting legs, teams that can defend compactly and break in three passes may shape the knockout rounds."
    },
    {
      id: "s3",
      title: "Set pieces keep deciding tight games",
      tag: "Margins",
      body: "Knockout football often turns on restarts, second balls, and goalkeepers who handle crowded penalty areas."
    }
  ]
};
