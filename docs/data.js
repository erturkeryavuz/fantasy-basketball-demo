// Dataset for the Fantasy Basketball public static showcase.
// - All 8 players and 4 clubs are fictional. They stand in for the sample records of the original project.
// - Ratings, measurements and bios are invented demo values aligned to `PlayerSerializer` choices and
//   `Player.save()` rarity thresholds. They are not statistics of any real athlete or league.
// - All portraits in `docs/assets/players/` are original illustrations (see `docs/THIRD-PARTY-NOTICES.md`).
// - Team badges in `docs/assets/teams/` and `docs/assets/basketball-logo.svg` are original author-created SVGs.

export const STARTING_CREDITS = 1000;

export const RARITY_META = {
  DarkBlueDiamond: { label: "Dark Blue Diamond", minOvr: 95 },
  PinkDiamond: { label: "Pink Diamond", minOvr: 90 },
  Diamond: { label: "Diamond", minOvr: 85 },
  Amethyst: { label: "Amethyst", minOvr: 80 },
  Ruby: { label: "Ruby", minOvr: 75 },
  Gold: { label: "Gold", minOvr: 55 },
};

export function rarityFromRating(ovr) {
  if (ovr >= 95) return "DarkBlueDiamond";
  if (ovr >= 90) return "PinkDiamond";
  if (ovr >= 85) return "Diamond";
  if (ovr >= 80) return "Amethyst";
  if (ovr >= 75) return "Ruby";
  return "Gold";
}

// Mirrors MarketplaceView.swift `samplePacks` + backend/myapp/views.py `OpenCardPackView` exactly.
export const CARD_PACKS = [
  {
    id: "gold",
    name: "Gold Pack",
    price: 500,
    swiftDescription: "1 card – %2 Ruby",
    weights: {
      Gold: 90,
      Ruby: 5,
      Amethyst: 3,
      Diamond: 1,
      PinkDiamond: 0.5,
      DarkBlueDiamond: 0.5,
    },
  },
  {
    id: "amethyst",
    name: "Amethyst Pack",
    price: 800,
    swiftDescription: "1 card – %2 Amethyst",
    weights: {
      Gold: 70,
      Ruby: 15,
      Amethyst: 8,
      Diamond: 4,
      PinkDiamond: 2,
      DarkBlueDiamond: 1,
    },
  },
  {
    id: "diamond",
    name: "Diamond Pack",
    price: 1000,
    swiftDescription: "1 card – %2 Diamond",
    weights: {
      Gold: 60,
      Ruby: 16,
      Amethyst: 10,
      Diamond: 8,
      PinkDiamond: 4,
      DarkBlueDiamond: 2,
    },
  },
];

// 4 fictional clubs paired with original geometric monogram badges
export const TEAMS = [
  {
    id: 1,
    name: "Ridgeport Lanterns",
    city: "Ridgeport",
    established_year: 1974,
    arena_name: "Lantern Hall",
    logo: "assets/teams/rpl.svg",
  },
  {
    id: 2,
    name: "Calder Bay Herons",
    city: "Calder Bay",
    established_year: 1981,
    arena_name: "Heron Point Arena",
    logo: "assets/teams/cbh.svg",
  },
  {
    id: 3,
    name: "Alderton Ibex",
    city: "Alderton",
    established_year: 1992,
    arena_name: "Summit Park Arena",
    logo: "assets/teams/ald.svg",
  },
  {
    id: 4,
    name: "Velmora Basket",
    city: "Velmora",
    established_year: 1958,
    arena_name: "Velmora Sports Hall",
    logo: "assets/teams/vb.svg",
  },
];

// 8 fictional players paired with original illustrated portraits (see THIRD-PARTY-NOTICES.md)
const RAW_PLAYERS = [
  {
    id: 1,
    name: "Darian Holloway",
    team: 1,
    position: "Guard",
    age: 27,
    height: 194,
    weight: 89,
    overall_rating: 96,
    experience_years: 6,
    nationality: "USA",
    best_skill: "playmaking",
    bio: "Court general",
    profile_picture: "assets/players/holloway.jpg",
    provenance: "fictional_demo",
    photoCredit: "Original illustrated portrait of a fictional player",
  },
  {
    id: 2,
    name: "Marcus Velline",
    team: 2,
    position: "Forward",
    age: 31,
    height: 202,
    weight: 104,
    overall_rating: 95,
    experience_years: 10,
    nationality: "USA",
    best_skill: "athleticism",
    bio: "Demo card profile: explosive open-floor forward and steady veteran voice.",
    profile_picture: "assets/players/velline.jpg",
    provenance: "fictional_demo",
    photoCredit: "Original illustrated portrait of a fictional player",
  },
  {
    id: 3,
    name: "Terrell Ashmont",
    team: 3,
    position: "Forward",
    age: 29,
    height: 208,
    weight: 107,
    overall_rating: 92,
    experience_years: 7,
    nationality: "USA",
    best_skill: "defense",
    bio: "Demo card profile: long-armed rim protector with a reliable elbow jumper.",
    profile_picture: "assets/players/ashmont.jpg",
    provenance: "fictional_demo",
    photoCredit: "Original illustrated portrait of a fictional player",
  },
  {
    id: 4,
    name: "Elias Corwyn",
    team: 3,
    position: "Guard",
    age: 25,
    height: 191,
    weight: 86,
    overall_rating: 90,
    experience_years: 4,
    nationality: "USA",
    best_skill: "three_point_shooting",
    bio: "Demo card profile: quick-release perimeter shooter and second ball handler.",
    profile_picture: "assets/players/corwyn.jpg",
    provenance: "fictional_demo",
    photoCredit: "Original illustrated portrait of a fictional player",
  },
  {
    id: 5,
    name: "Jay Whitcombe",
    team: 1,
    position: "Forward",
    age: 30,
    height: 199,
    weight: 98,
    overall_rating: 87,
    experience_years: 9,
    nationality: "USA",
    best_skill: "leadership",
    bio: "Demo card profile: strong two-way wing who organizes the defense and rebounds hard.",
    profile_picture: "assets/players/whitcombe.jpg",
    provenance: "fictional_demo",
    photoCredit: "Original illustrated portrait of a fictional player",
  },
  {
    id: 6,
    name: "Andre Castellane",
    team: 4,
    position: "Forward",
    age: 26,
    height: 206,
    weight: 105,
    overall_rating: 82,
    experience_years: 5,
    nationality: "USA",
    best_skill: "mid_range_shooting",
    bio: "Demo card profile: versatile stretch forward anchoring Velmora frontcourt lineups.",
    profile_picture: "assets/players/castellane.jpg",
    provenance: "fictional_demo",
    photoCredit: "Original illustrated portrait of a fictional player",
  },
  {
    id: 7,
    name: "Iker Valdoria",
    team: 4,
    position: "Guard",
    age: 24,
    height: 195,
    weight: 90,
    overall_rating: 76,
    experience_years: 3,
    nationality: "Spain",
    best_skill: "shooting",
    bio: "Demo card profile: combo guard creating perimeter spacing and early-clock reads.",
    profile_picture: "assets/players/valdoria.jpg",
    provenance: "fictional_demo",
    photoCredit: "Original illustrated portrait of a fictional player",
  },
  {
    id: 8,
    name: "Cole Rhodewell",
    team: 2,
    position: "Guard",
    age: 21,
    height: 185,
    weight: 82,
    overall_rating: 70,
    experience_years: 2,
    nationality: "USA",
    best_skill: "clutch",
    bio: "Demo card profile: young perimeter guard focusing on calm finishes and transition energy.",
    profile_picture: "assets/players/rhodewell.jpg",
    provenance: "fictional_demo",
    photoCredit: "Original illustrated portrait of a fictional player",
  },
];

const TEAM_MAP = Object.fromEntries(TEAMS.map((t) => [t.id, t]));

export const PLAYERS = RAW_PLAYERS.map((p) => ({
  ...p,
  team_name: TEAM_MAP[p.team].name,
  rarity: rarityFromRating(p.overall_rating),
}));

export const POSITIONS = ["All", ...Array.from(new Set(PLAYERS.map((p) => p.position))).sort()];
export const NATIONALITIES = ["All", ...Array.from(new Set(PLAYERS.map((p) => p.nationality))).sort()];

// Verified Backend-Only League & Standings endpoints (implemented in backend/myapp/views.py, not wired in SwiftUI).
export const BACKEND_LEAGUE_STEPS = [
  {
    id: "list",
    title: "1. List Active Leagues",
    method: "GET",
    endpoint: "/api/leagues/",
    permission: "IsAuthenticated",
    djangoView: "LeagueListView",
    summary: "Returns active leagues configured in Django. Users inspect capacity and start dates before submitting a 10-player roster.",
    request: null,
    status: 200,
    response: [
      {
        id: 1,
        name: "Graduation Demo League",
        description: "4-manager demonstration league",
        start_date: "2026-11-22",
        end_date: "2026-12-06",
        max_players: 4,
        active: true,
        current_day: 1,
        status: "pending",
      },
    ],
  },
  {
    id: "join",
    title: "2. Join League (10 Roster / 5 Starters)",
    method: "POST",
    endpoint: "/api/join-league/",
    permission: "IsAuthenticated",
    djangoView: "JoinLeagueView",
    summary: "Validates 10 unique existing player IDs and 5 starting-five IDs as a subset, then writes UserLeague + 10 UserLeaguePlayer rows atomically (Phase 2A fixed the `team=` FK mismatch).",
    request: {
      league_id: 1,
      player_ids: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      starting_five_ids: [1, 2, 3, 4, 5],
    },
    status: 201,
    response: {
      message: "Successfully joined the league and created team!",
    },
  },
  {
    id: "start",
    title: "3. Generate Round-Robin Schedule",
    method: "POST",
    endpoint: "/api/start-league-manual/1/",
    permission: "IsAdminUser (Staff Only)",
    djangoView: "start_league_manual",
    summary: "Hardened in Phase 2A from unsafe GET to staff-only POST, preventing duplicate schedules and correcting invalid status `'ongoing'` to `'in_progress'`.",
    request: {},
    status: 200,
    response: {
      message: "League matches created successfully.",
      match_count: 6,
    },
  },
  {
    id: "record",
    title: "4. Record Match Result",
    method: "POST",
    endpoint: "/api/record-match/",
    permission: "IsAdminUser (Staff Only)",
    djangoView: "RecordMatchResultView",
    summary: "Restricted to staff in Phase 2A with non-negative integer score validation. Atomically updates Match winner/status and records PlayerStats.",
    request: {
      match_id: 1,
      score1: 112,
      score2: 104,
    },
    status: 200,
    response: {
      message: "Match result recorded.",
    },
  },
  {
    id: "standings",
    title: "5. Query League Standings",
    method: "GET",
    endpoint: "/api/standings/?league_id=1",
    permission: "IsAuthenticated",
    djangoView: "LeagueStandingsView",
    summary: "Computes wins, losses, and 3-point table rankings from finished Match records sorted descending by points.",
    request: null,
    status: 200,
    response: [
      { player_id: 1, username: "hoopfan", wins: 3, losses: 0, points: 9 },
      { player_id: 2, username: "rival99", wins: 2, losses: 1, points: 6 },
      { player_id: 3, username: "coach_ist", wins: 1, losses: 2, points: 3 },
      { player_id: 4, username: "court_mgr", wins: 0, losses: 3, points: 0 },
    ],
  },
];
