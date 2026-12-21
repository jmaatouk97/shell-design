import { create } from "zustand";
import { DEMO_ACCOUNT, GAMES, type ClientAccount, type Game } from "./clientData";

export type HubView = "library" | "discovery";
export type HubDensity = "large" | "compact" | "list";
export type HubSort = "recent" | "az" | "playtime" | "size";
export type Currency = "USD" | "LBP";

export interface HubFilters {
  query: string;
  installedOnly: boolean;
  multiplayer: boolean;
  controller: boolean;
  topPlayed: boolean;
  genres: string[];
  years: number[];
  maxPlayers: number | null;
  launchers: string[];
  drawerOpen: boolean;
}

export const defaultFilters = (): HubFilters => ({
  query: "",
  installedOnly: false,
  multiplayer: false,
  controller: false,
  topPlayed: false,
  genres: [],
  years: [],
  maxPlayers: null,
  launchers: [],
  drawerOpen: false,
});

interface ClientState {
  account: ClientAccount | null;
  authError: string | null;
  remember: boolean;

  view: HubView;
  density: HubDensity;
  sort: HubSort;
  currency: Currency;
  filters: HubFilters;
  searchOpen: boolean;
  loading: boolean;
  toast: string | null;

  login: (username: string, password: string) => boolean;
  signOut: () => void;
  setRemember: (value: boolean) => void;
  setView: (view: HubView) => void;
  setDensity: (density: HubDensity) => void;
  setSort: (sort: HubSort) => void;
  toggleCurrency: () => void;
  setQuery: (query: string) => void;
  toggleChip: (chip: "installedOnly" | "multiplayer" | "controller" | "topPlayed") => void;
  toggleGenre: (genre: string) => void;
  toggleYear: (year: number) => void;
  setMaxPlayers: (value: number | null) => void;
  toggleLauncher: (launcher: string) => void;
  toggleDrawer: () => void;
  resetFilters: () => void;
  setSearchOpen: (open: boolean) => void;
  setLoading: (loading: boolean) => void;
  showToast: (message: string) => void;
}

let toastTimer: number | undefined;

export const useClient = create<ClientState>((set, get) => ({
  account: null,
  authError: null,
  remember: true,

  view: "library",
  density: "large",
  sort: "recent",
  currency: "USD",
  filters: defaultFilters(),
  searchOpen: false,
  loading: false,
  toast: null,

  login: (username, password) => {
    const id = username.trim().toLowerCase();
    const matched =
      id === DEMO_ACCOUNT.username.toLowerCase() ||
      id === DEMO_ACCOUNT.email.toLowerCase();

    if (!id) {
      set({ authError: "Enter your username or email to continue." });
      return false;
    }
    if (!password) {
      set({ authError: "Enter your password to continue." });
      return false;
    }
    if (!matched || password !== DEMO_ACCOUNT.password) {
      set({ authError: "Those credentials don't match the demo account." });
      return false;
    }
    set({
      account: { ...DEMO_ACCOUNT },
      authError: null,
      view: "library",
      density: "large",
      sort: "recent",
      currency: "USD",
      filters: defaultFilters(),
      searchOpen: false,
      loading: true,
    });
    window.setTimeout(() => set({ loading: false }), 460);
    return true;
  },

  signOut: () =>
    set({
      account: null,
      authError: null,
      view: "library",
      density: "large",
      sort: "recent",
      currency: "USD",
      filters: defaultFilters(),
      searchOpen: false,
      loading: false,
    }),

  setRemember: (remember) => set({ remember }),
  setView: (view) => set({ view }),
  setDensity: (density) => set({ density }),
  setSort: (sort) => set({ sort }),
  toggleCurrency: () => set((s) => ({ currency: s.currency === "USD" ? "LBP" : "USD" })),
  setQuery: (query) => set((s) => ({ filters: { ...s.filters, query } })),

  toggleChip: (chip) =>
    set((s) => ({ filters: { ...s.filters, [chip]: !s.filters[chip] } })),

  toggleGenre: (genre) =>
    set((s) => ({
      filters: {
        ...s.filters,
        genres: s.filters.genres.includes(genre)
          ? s.filters.genres.filter((g) => g !== genre)
          : [...s.filters.genres, genre],
      },
    })),

  toggleYear: (year) =>
    set((s) => ({
      filters: {
        ...s.filters,
        years: s.filters.years.includes(year)
          ? s.filters.years.filter((y) => y !== year)
          : [...s.filters.years, year],
      },
    })),

  setMaxPlayers: (maxPlayers) => set((s) => ({ filters: { ...s.filters, maxPlayers } })),

  toggleLauncher: (launcher) =>
    set((s) => ({
      filters: {
        ...s.filters,
        launchers: s.filters.launchers.includes(launcher)
          ? s.filters.launchers.filter((l) => l !== launcher)
          : [...s.filters.launchers, launcher],
      },
    })),

  toggleDrawer: () => set((s) => ({ filters: { ...s.filters, drawerOpen: !s.filters.drawerOpen } })),

  resetFilters: () => set({ filters: defaultFilters() }),

  setSearchOpen: (searchOpen) => set({ searchOpen }),

  setLoading: (loading) => set({ loading }),

  showToast: (message) => {
    if (toastTimer) window.clearTimeout(toastTimer);
    set({ toast: message });
    toastTimer = window.setTimeout(() => set({ toast: null }), 2400);
  },
}));

/** Pure filter + sort pipeline used by both Library and Discovery views. */
export function selectGames(filters: HubFilters, sort: HubSort, source: Game[] = GAMES): Game[] {
  const q = filters.query.trim().toLowerCase();
  let result = source.filter((game) => {
    if (q) {
      const haystack = `${game.title} ${game.acronym} ${game.publisher}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (filters.installedOnly && !["INSTALLED", "UPDATE", "QUEUED"].includes(game.state)) return false;
    if (filters.multiplayer && !game.multiplayer) return false;
    if (filters.controller && !game.controller) return false;
    if (filters.topPlayed && game.playtimeMin < 60 * 60) return false;
    if (filters.genres.length && !game.genres.some((g) => filters.genres.includes(g))) return false;
    if (filters.years.length && !filters.years.includes(game.year)) return false;
    if (filters.maxPlayers !== null && game.maxPlayers > filters.maxPlayers) return false;
    if (filters.launchers.length && !filters.launchers.includes(game.launcher)) return false;
    return true;
  });

  result = [...result];
  switch (sort) {
    case "az":
      result.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "playtime":
      result.sort((a, b) => b.playtimeMin - a.playtimeMin);
      break;
    case "size":
      result.sort((a, b) => b.sizeGb - a.sizeGb);
      break;
    case "recent":
    default:
      result.sort((a, b) => a.lastPlayedMin - b.lastPlayedMin);
      break;
  }
  return result;
}

export function activeFilterCount(filters: HubFilters): number {
  return (
    Number(filters.installedOnly) +
    Number(filters.multiplayer) +
    Number(filters.controller) +
    Number(filters.topPlayed) +
    filters.genres.length +
    filters.years.length +
    filters.launchers.length +
    Number(filters.maxPlayers !== null) +
    Number(Boolean(filters.query))
  );
}
