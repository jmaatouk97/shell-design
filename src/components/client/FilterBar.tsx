import { useMemo } from "react";
import {
  ChevronDown,
  Gamepad2,
  Grid2X2,
  HardDrive,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  Users,
  X,
} from "lucide-react";
import { ALL_GENRES, GAMES } from "../../clientData";
import { activeFilterCount, useClient, type HubDensity } from "../../clientStore";
import { cx } from "./uiBits";

const YEARS = Array.from(new Set(GAMES.map((g) => g.year))).sort((a, b) => b - a);
const PLAYER_STEPS = [1, 2, 4, 8, 16, 32, 64, 100];
const LAUNCHERS = ["Steam", "Epic", "Riot", "Direct"];

const CHIPS = [
  { key: "installedOnly" as const, label: "Installed only", icon: HardDrive },
  { key: "multiplayer" as const, label: "Multiplayer / Co-op", icon: Users },
  { key: "controller" as const, label: "Controller ready", icon: Gamepad2 },
  { key: "topPlayed" as const, label: "Top played", icon: LayoutGrid },
];

export function FilterBar({ resultCount }: { resultCount: number }) {
  const filters = useClient((s) => s.filters);
  const density = useClient((s) => s.density);
  const setDensity = useClient((s) => s.setDensity);
  const setQuery = useClient((s) => s.setQuery);
  const toggleChip = useClient((s) => s.toggleChip);
  const toggleGenre = useClient((s) => s.toggleGenre);
  const toggleYear = useClient((s) => s.toggleYear);
  const setMaxPlayers = useClient((s) => s.setMaxPlayers);
  const toggleLauncher = useClient((s) => s.toggleLauncher);
  const toggleDrawer = useClient((s) => s.toggleDrawer);
  const resetFilters = useClient((s) => s.resetFilters);

  const count = useMemo(() => activeFilterCount(filters), [filters]);
  const playerIndex = filters.maxPlayers === null
    ? PLAYER_STEPS.length - 1
    : Math.max(0, PLAYER_STEPS.indexOf(filters.maxPlayers));

  return (
    <div className="filter-bar">
      <div className="filter-row">
        <div className="search-box">
          <Search size={14} />
          <input
            value={filters.query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search titles, acronyms, publishers…"
            aria-label="Search games"
          />
          {filters.query && (
            <button className="text-btn" onClick={() => setQuery("")} aria-label="Clear search">
              <X size={13} />
            </button>
          )}
        </div>

        {CHIPS.map((chip) => (
          <button
            key={chip.key}
            className="quick-chip"
            data-on={filters[chip.key]}
            onClick={() => toggleChip(chip.key)}
          >
            <chip.icon size={12} /> {chip.label}
          </button>
        ))}

        <div className="filter-tools">
          <span className="filter-count-text"><b className="num">{resultCount}</b> results</span>
          <button className="quick-chip" onClick={toggleDrawer} aria-expanded={filters.drawerOpen}>
            <SlidersHorizontal size={12} /> Filters
            {count > 0 && <span className="count-badge num">{count}</span>}
            <ChevronDown size={11} style={{ transform: filters.drawerOpen ? "rotate(180deg)" : "none" }} />
          </button>
          <div className="seg" aria-label="Grid density">
            {([
              ["large", LayoutGrid, "Large grid"],
              ["compact", Grid2X2, "Compact grid"],
              ["list", List, "Table / list view"],
            ] as Array<[HubDensity, typeof LayoutGrid, string]>).map(([value, Icon, title]) => (
              <button
                key={value}
                title={title}
                aria-label={title}
                data-active={density === value}
                onClick={() => setDensity(value)}
              >
                <Icon size={14} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {filters.drawerOpen && (
        <div className="filter-drawer">
          <div className="filter-group">
            <h4>Genre</h4>
            <div className="genre-grid scroll-thin">
              {ALL_GENRES.map((genre) => (
                <button
                  key={genre}
                  className="mini-chip"
                  data-on={filters.genres.includes(genre)}
                  onClick={() => toggleGenre(genre)}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h4>Release year</h4>
            <div className="genre-grid">
              {YEARS.slice(0, 12).map((year) => (
                <button
                  key={year}
                  className="mini-chip num"
                  data-on={filters.years.includes(year)}
                  onClick={() => toggleYear(year)}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h4>Max players</h4>
            <div className="range-value num">
              {filters.maxPlayers === null ? "Any group size" : `Up to ${filters.maxPlayers} players`}
            </div>
            <input
              className="range-input"
              type="range"
              min={0}
              max={PLAYER_STEPS.length - 1}
              step={1}
              value={playerIndex}
              onChange={(e) => {
                const i = Number(e.target.value);
                setMaxPlayers(i >= PLAYER_STEPS.length - 1 ? null : PLAYER_STEPS[i]);
              }}
              style={{ "--range": `${(playerIndex / (PLAYER_STEPS.length - 1)) * 100}%` } as React.CSSProperties}
            />
          </div>

          <div className="filter-group">
            <h4>Launcher source</h4>
            <div className="genre-grid">
              {LAUNCHERS.map((launcher) => (
                <button
                  key={launcher}
                  className="mini-chip"
                  data-on={filters.launchers.includes(launcher)}
                  onClick={() => toggleLauncher(launcher)}
                >
                  {launcher}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-foot">
            <span className="faint" style={{ fontSize: 10.5 }}>
              Filters apply to both Library and Discovery.
            </span>
            <button className={cx("text-btn")} onClick={resetFilters}>Clear all filters</button>
          </div>
        </div>
      )}
    </div>
  );
}
