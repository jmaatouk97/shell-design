/**
 * Client Hub — mock domain data.
 *
 * Everything here is deliberately self-contained: the client-facing login and
 * game hub has its own account, catalogue and state, separate from the operator
 * "Nexus Lounge OS" data in data.ts / gamesData.ts.
 */

export type InstallState = "INSTALLED" | "UPDATE" | "QUEUED" | "CATALOG";
export type Tier = "FREE" | "PLUS" | "PRO" | "ULTIMATE";
export type Launcher = "Steam" | "Epic" | "Riot" | "Direct";

export interface Game {
  id: string;
  title: string;
  acronym: string;
  publisher: string;
  genres: string[];
  year: number;
  maxPlayers: number;
  multiplayer: boolean;
  controller: boolean;
  launcher: Launcher;
  state: InstallState;
  tier: Tier;
  /** Size on the local disk, in gigabytes. */
  sizeGb: number;
  /** Lifetime playtime, in minutes. */
  playtimeMin: number;
  /** Minutes since the game was last launched. */
  lastPlayedMin: number;
  /** Live player count. */
  activePlayers: number;
  rating: number;
  accent: string;
  accent2: string;
  /** Deterministic seed used by the CSS art generator. */
  seed: number;
}

export interface ClientAccount {
  username: string;
  email: string;
  password: string;
  memberId: string;
  initials: string;
  tier: Tier;
  balanceUsd: number;
  sessionMinutesLeft: number;
  stationId: string;
}

export const DEMO_ACCOUNT: ClientAccount = {
  username: "ghostbyte",
  email: "ghostbyte@nexus.gg",
  password: "nexus123",
  memberId: "NX-2291",
  initials: "GB",
  tier: "PLUS",
  balanceUsd: 24.5,
  sessionMinutesLeft: 92,
  stationId: "PC-04",
};

/** Approximate conversion used only for the demo balance toggle. */
export const LBP_PER_USD = 90_000;

type Row = [
  title: string,
  acronym: string,
  publisher: string,
  genres: string,
  year: number,
  maxPlayers: number,
  controller: 0 | 1,
  launcher: Launcher,
  state: InstallState,
  tier: Tier,
  sizeGb: number,
  hours: number,
  lastPlayedMin: number,
  active: number,
  accent: string,
  accent2: string,
];

const SEEDS: Row[] = [
  ["Dota 2", "DOTA", "Valve", "MOBA,Strategy", 2013, 10, 0, "Steam", "INSTALLED", "FREE", 42.6, 812, 48, 612340, "#c23c2a", "#5e1710"],
  ["Counter-Strike 2", "CS2", "Valve", "FPS,Tactical", 2012, 10, 0, "Steam", "INSTALLED", "FREE", 78.2, 1240, 12, 811200, "#e8b341", "#7c5310"],
  ["PUBG: BATTLEGROUNDS", "PUBG", "Krafton", "Battle Royale,Shooter", 2017, 100, 0, "Steam", "UPDATE", "PLUS", 64.1, 340, 2880, 298400, "#f2a33c", "#6b3a08"],
  ["League of Legends", "LOL", "Riot Games", "MOBA,Strategy", 2009, 10, 0, "Riot", "INSTALLED", "FREE", 32.8, 990, 96, 720100, "#0bc6e3", "#07506b"],
  ["Apex Legends", "APEX", "Electronic Arts", "Battle Royale,Shooter", 2019, 60, 1, "Steam", "INSTALLED", "FREE", 88.4, 268, 240, 210400, "#d64545", "#5f1717"],
  ["Fortnite", "FN", "Epic Games", "Battle Royale,Shooter", 2017, 100, 1, "Epic", "CATALOG", "FREE", 0, 0, 0, 980300, "#7b5cff", "#2d1e83"],
  ["Rocket League", "RL", "Psyonix", "Sports,Racing", 2015, 8, 1, "Steam", "INSTALLED", "FREE", 26.3, 156, 1440, 88400, "#2f86ff", "#123c7c"],
  ["Overwatch 2", "OW2", "Blizzard", "Hero Shooter,Shooter", 2016, 10, 1, "Steam", "UPDATE", "FREE", 55.7, 210, 720, 142300, "#f99e1a", "#7a4305"],
  ["Call of Duty: Warzone", "COD", "Activision", "Battle Royale,Shooter", 2020, 150, 1, "Steam", "CATALOG", "FREE", 0, 0, 0, 341000, "#9aa7b2", "#3b444d"],
  ["VALORANT", "VAL", "Riot Games", "Tactical FPS,Shooter", 2020, 10, 0, "Riot", "INSTALLED", "FREE", 34.2, 430, 30, 198700, "#ff4655", "#6e1620"],
  ["Grand Theft Auto V", "GTA5", "Rockstar Games", "Action,Adventure", 2013, 30, 1, "Steam", "INSTALLED", "PRO", 94.5, 610, 10080, 156200, "#f0a500", "#7a5200"],
  ["Elden Ring", "ER", "FromSoftware", "RPG,Action", 2022, 4, 1, "Steam", "QUEUED", "PRO", 86.9, 0, 0, 74300, "#d4af37", "#6b5510"],
  ["Cyberpunk 2077", "CP77", "CD Projekt", "RPG,Action", 2020, 1, 1, "Steam", "INSTALLED", "PRO", 112.4, 88, 4320, 41200, "#f5c518", "#7a6708"],
  ["Baldur's Gate 3", "BG3", "Larian Studios", "RPG,Strategy", 2023, 4, 1, "Steam", "UPDATE", "PRO", 122.8, 142, 2160, 52300, "#b8894b", "#5c3f1f"],
  ["The Witcher 3", "TW3", "CD Projekt", "RPG,Adventure", 2015, 1, 1, "Steam", "INSTALLED", "PLUS", 58.3, 320, 20160, 28100, "#e0e0e0", "#5a5a5a"],
  ["Minecraft", "MC", "Mojang", "Sandbox,Creative", 2011, 100, 0, "Direct", "INSTALLED", "FREE", 2.1, 1420, 20, 289400, "#5aa027", "#2a5015"],
  ["Roblox", "RBX", "Roblox Corp", "Sandbox,Creative", 2006, 20, 1, "Direct", "CATALOG", "FREE", 0, 0, 0, 512000, "#e2231a", "#70100c"],
  ["Among Us", "AU", "InnerSloth", "Party,Casual", 2018, 10, 1, "Steam", "INSTALLED", "FREE", 0.6, 74, 360, 96200, "#ef4444", "#7f1d1d"],
  ["Fall Guys", "FG", "Mediatonic", "Party,Casual", 2020, 32, 1, "Steam", "CATALOG", "FREE", 0, 0, 0, 118300, "#b967ff", "#5b21b6"],
  ["Dead by Daylight", "DBD", "Behaviour", "Horror,Asymmetric", 2016, 5, 1, "Steam", "CATALOG", "PLUS", 0, 0, 0, 64300, "#b91c1c", "#4c1010"],
  ["Rainbow Six Siege", "R6", "Ubisoft", "Tactical FPS,Shooter", 2015, 10, 1, "Steam", "INSTALLED", "PRO", 68.4, 505, 180, 121000, "#14b8a6", "#0b5e57"],
  ["Halo Infinite", "HALO", "Xbox Game Studios", "Shooter,Action", 2021, 24, 1, "Steam", "CATALOG", "PRO", 0, 0, 0, 33200, "#16a34a", "#0b5c28"],
  ["Destiny 2", "D2", "Bungie", "MMO,Shooter", 2017, 12, 1, "Steam", "QUEUED", "FREE", 74.9, 0, 0, 58900, "#7dd3fc", "#1e5a8a"],
  ["Path of Exile", "POE", "Grinding Gear", "ARPG,RPG", 2013, 6, 0, "Steam", "INSTALLED", "FREE", 45.2, 233, 1440, 41200, "#d97706", "#7c4a03"],
  ["Warframe", "WF", "Digital Extremes", "Action,Shooter", 2013, 8, 1, "Steam", "INSTALLED", "FREE", 52.6, 190, 720, 47800, "#22d3ee", "#0e6c7a"],
  ["Football Manager 24", "FM24", "Sports Interactive", "Sports,Strategy", 2023, 1, 0, "Steam", "CATALOG", "PRO", 0, 0, 0, 21200, "#22c55e", "#14532d"],
  ["EA Sports FC 24", "FC24", "Electronic Arts", "Sports,Simulation", 2023, 22, 1, "Epic", "CATALOG", "PRO", 0, 0, 0, 88300, "#facc15", "#8a7005"],
  ["NBA 2K24", "2K24", "2K Sports", "Sports,Simulation", 2023, 10, 1, "Steam", "CATALOG", "PRO", 0, 0, 0, 42100, "#fb923c", "#8a3d0e"],
  ["Hogwarts Legacy", "HL", "Warner Bros", "RPG,Adventure", 2023, 1, 1, "Steam", "INSTALLED", "PRO", 105.3, 64, 10080, 39800, "#d4af37", "#6b5510"],
  ["Starfield", "SF", "Bethesda", "RPG,Adventure", 2023, 1, 1, "Steam", "QUEUED", "PRO", 128.5, 0, 0, 27600, "#38bdf8", "#134e6f"],
  ["Helldivers 2", "HD2", "Arrowhead", "Shooter,Co-op", 2024, 4, 1, "Steam", "INSTALLED", "PRO", 34.1, 41, 120, 156800, "#fbbf24", "#7c5a05"],
  ["Palworld", "PAL", "Pocketpair", "Survival,Creative", 2024, 32, 1, "Steam", "UPDATE", "PLUS", 18.7, 26, 1440, 94500, "#60a5fa", "#1e4c8a"],
  ["Lethal Company", "LC", "Zeekerss", "Horror,Co-op", 2023, 4, 1, "Steam", "INSTALLED", "PLUS", 0.3, 12, 240, 51200, "#a3e635", "#3f6212"],
  ["Sons of the Forest", "SOTF", "Endnight", "Survival,Horror", 2023, 4, 1, "Steam", "CATALOG", "PLUS", 0, 0, 0, 33900, "#84cc16", "#365314"],
  ["The Forest", "TF", "Endnight", "Survival,Horror", 2018, 4, 1, "Steam", "INSTALLED", "PLUS", 12.4, 58, 4320, 12400, "#65a30d", "#365314"],
  ["ARK: Survival Evolved", "ARK", "Studio Wildcard", "Survival,Sandbox", 2015, 100, 1, "Steam", "INSTALLED", "PLUS", 78.9, 176, 2880, 38700, "#f97316", "#7c2d12"],
  ["Rust", "RUST", "Facepunch", "Survival,Shooter", 2013, 100, 0, "Steam", "CATALOG", "PRO", 0, 0, 0, 74200, "#b45309", "#78350f"],
  ["Team Fortress 2", "TF2", "Valve", "Shooter,Casual", 2007, 24, 0, "Steam", "INSTALLED", "FREE", 15.2, 401, 720, 63200, "#cf5600", "#6b2c00"],
  ["Heroes of the Storm", "HOTS", "Blizzard", "MOBA,Strategy", 2015, 10, 0, "Direct", "CATALOG", "FREE", 0, 0, 0, 8900, "#f59e0b", "#7c4a03"],
  ["SMITE", "SMITE", "Hi-Rez", "MOBA,Action", 2014, 10, 1, "Steam", "CATALOG", "FREE", 0, 0, 0, 21400, "#a855f7", "#581c87"],
  ["Hades", "HADES", "Supergiant", "Roguelike,Action", 2020, 1, 1, "Steam", "INSTALLED", "PLUS", 4.2, 97, 2880, 18200, "#ef4444", "#7f1d1d"],
  ["Dead Cells", "DC", "Motion Twin", "Roguelike,Action", 2018, 1, 1, "Steam", "INSTALLED", "PLUS", 1.8, 64, 10080, 12100, "#14b8a6", "#0f766e"],
  ["Hollow Knight", "HK", "Team Cherry", "Metroidvania,Action", 2017, 1, 1, "Steam", "CATALOG", "PLUS", 0, 0, 0, 19300, "#3b82f6", "#1e3a8a"],
  ["Stardew Valley", "SV", "ConcernedApe", "Simulation,Casual", 2016, 4, 1, "Steam", "INSTALLED", "PLUS", 0.6, 288, 240, 34100, "#84cc16", "#3f6212"],
  ["Terraria", "TER", "Re-Logic", "Sandbox,Adventure", 2011, 8, 1, "Steam", "INSTALLED", "PLUS", 0.9, 344, 720, 27800, "#22c55e", "#14532d"],
  ["No Man's Sky", "NMS", "Hello Games", "Exploration,Adventure", 2016, 32, 1, "Steam", "QUEUED", "PRO", 96.4, 0, 0, 31200, "#8b5cf6", "#4c1d95"],
  ["Mass Effect Legendary", "ME", "BioWare", "RPG,Action", 2021, 1, 1, "Steam", "CATALOG", "PRO", 0, 0, 0, 9800, "#22d3ee", "#155e75"],
  ["Dragon Age: The Veilguard", "DAV", "BioWare", "RPG,Action", 2024, 1, 1, "Steam", "CATALOG", "PRO", 0, 0, 0, 14300, "#f43f5e", "#881337"],
];

const PREFIX = ["Nebula", "Iron", "Crimson", "Neon", "Shadow", "Astral", "Void", "Titan", "Echo", "Frost", "Solar", "Phantom", "Cyber", "Atomic", "Wild", "Dark", "Rogue", "Prime", "Hyper", "Lunar"];
const SUFFIX = ["Protocol", "Frontier", "Odyssey", "Requiem", "Syndicate", "Horizon", "Dominion", "Uprising", "Legacy", "Nexus", "Vanguard", "Ascent", "Rift", "Outpost", "Resonance", "Division", "Tactics", "Unleashed", "Prime", "Zero"];
const PUBLISHERS = ["Valve", "Electronic Arts", "Ubisoft", "Activision", "CD Projekt", "Bethesda", "Square Enix", "Bandai Namco", "Capcom", "Sega", "2K Sports", "Warner Bros"];
const GENRES = ["Shooter", "RPG", "Strategy", "Adventure", "Sports", "Racing", "Horror", "Sandbox", "Party", "Simulation", "Fighting", "Platformer"];
const COLORS: Array<[string, string]> = [
  ["#38bdf8", "#0c4a6e"], ["#f472b6", "#831843"], ["#a3e635", "#3f6212"], ["#fb923c", "#7c2d12"],
  ["#818cf8", "#312e81"], ["#facc15", "#854d0e"], ["#2dd4bf", "#115e59"], ["#f87171", "#7f1d1d"],
  ["#c084fc", "#581c87"], ["#4ade80", "#14532d"], ["#60a5fa", "#1e3a8a"], ["#fbbf24", "#78350f"],
];

function acronymOf(title: string): string {
  const words = title.replace(/[^a-zA-Z0-9 ]/g, "").split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 4).toUpperCase();
  return words.slice(0, 3).map((w) => w[0]).join("").toUpperCase();
}

function buildSeeds(): Game[] {
  const games = SEEDS.map((row, i) => {
    const [title, acronym, publisher, genreCsv, year, maxPlayers, controller, launcher, state, tier, sizeGb, hours, lastPlayedMin, active, accent, accent2] = row;
    return {
      id: `g-${String(i + 1).padStart(3, "0")}`,
      title,
      acronym,
      publisher,
      genres: genreCsv.split(","),
      year,
      maxPlayers,
      multiplayer: maxPlayers > 1,
      controller: Boolean(controller),
      launcher,
      state,
      tier,
      sizeGb,
      playtimeMin: Math.round(hours * 60),
      lastPlayedMin,
      activePlayers: active,
      rating: Math.round((3.5 + ((i * 37) % 15) / 10) * 10) / 10,
      accent,
      accent2,
      seed: i + 1,
    } satisfies Game;
  });

  // Generate additional catalogue titles so the grid can demonstrate
  // virtualization with 200+ entries.
  const TARGET = 224;
  const launchers: Launcher[] = ["Steam", "Epic", "Steam", "Direct", "Riot"];
  for (let i = games.length; i < TARGET; i += 1) {
    const k = i - games.length;
    const title = `${PREFIX[k % PREFIX.length]} ${SUFFIX[Math.floor(k / PREFIX.length) % SUFFIX.length]}`;
    const [accent, accent2] = COLORS[k % COLORS.length];
    const genre = GENRES[k % GENRES.length];
    const genre2 = GENRES[(k + 5) % GENRES.length];
    const tier: Tier = (["FREE", "PLUS", "PRO", "ULTIMATE"] as Tier[])[k % 4];
    games.push({
      id: `g-${String(i + 1).padStart(3, "0")}`,
      title,
      acronym: acronymOf(title),
      publisher: PUBLISHERS[k % PUBLISHERS.length],
      genres: [genre, genre2],
      year: 2012 + (k % 14),
      maxPlayers: [1, 2, 4, 8, 16, 32, 64, 100][k % 8],
      multiplayer: (k % 8) !== 0,
      controller: k % 3 !== 0,
      launcher: launchers[k % launchers.length],
      state: "CATALOG",
      tier,
      sizeGb: Math.round((12 + ((k * 13) % 110)) * 10) / 10,
      playtimeMin: 0,
      lastPlayedMin: 0,
      activePlayers: 120 + ((k * 977) % 84000),
      rating: Math.round((3.2 + ((k * 17) % 18) / 10) * 10) / 10,
      accent,
      accent2,
      seed: i + 1,
    });
  }
  return games;
}

export const GAMES: Game[] = buildSeeds();

export const TRENDING_IDS = ["g-002", "g-001", "g-010", "g-032"];
export const FEATURED_ID = "g-002";
export const POPULAR_IDS = ["g-001", "g-010", "g-005", "g-031", "g-032", "g-033", "g-035", "g-036"];
export const COOP_IDS = ["g-031", "g-033", "g-034", "g-032", "g-036", "g-042", "g-043", "g-024"];

export const ALL_GENRES = Array.from(new Set(GAMES.flatMap((g) => g.genres))).sort();

export function gameById(id: string): Game | undefined {
  return GAMES.find((g) => g.id === id);
}

export function formatCount(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 10_000) return `${Math.round(value / 1000)}K`;
  if (value >= 1_000) return `${(value / 1000).toFixed(1)}K`;
  return String(value);
}

export function formatPlaytime(minutes: number): string {
  if (minutes <= 0) return "0h 00m";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${String(m).padStart(2, "0")}m`;
}

export function formatLastPlayed(minutes: number): string {
  if (minutes <= 0) return "Never";
  if (minutes < 60) return `${minutes}m ago`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)}h ago`;
  return `${Math.floor(minutes / 1440)}d ago`;
}

export function formatSize(gb: number): string {
  if (gb <= 0) return "—";
  return gb >= 100 ? `${gb.toFixed(0)} GB` : `${gb.toFixed(1)} GB`;
}

export function formatMoney(usd: number, currency: "USD" | "LBP"): string {
  if (currency === "LBP") {
    return `${Math.round(usd * LBP_PER_USD).toLocaleString("en-US")} LBP`;
  }
  return `$${usd.toFixed(2)}`;
}

export function formatSession(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m`;
}
