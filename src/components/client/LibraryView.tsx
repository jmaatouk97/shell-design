import { useMemo } from "react";
import { Clock3, Play } from "lucide-react";
import { GAMES } from "../../clientData";
import { selectGames, useClient } from "../../clientStore";
import { FilterBar } from "./FilterBar";
import { GameGrid, GridShelf } from "./GameGrid";

export function LibraryView() {
  const filters = useClient((s) => s.filters);
  const sort = useClient((s) => s.sort);
  const setSort = useClient((s) => s.setSort);
  const resetFilters = useClient((s) => s.resetFilters);
  const showToast = useClient((s) => s.showToast);

  const owned = useMemo(
    () => selectGames(filters, sort).filter((g) => g.state !== "CATALOG"),
    [filters, sort],
  );

  const continuePlaying = useMemo(
    () =>
      GAMES.filter((g) => g.state !== "CATALOG" && g.playtimeMin > 0)
        .sort((a, b) => a.lastPlayedMin - b.lastPlayedMin)
        .slice(0, 6),
    [],
  );

  return (
    <>
      <FilterBar resultCount={owned.length} />
      <div className="hub-content">
        <div className="view-head">
          <div>
            <h1 className="view-title">Your Library</h1>
            <p className="view-sub">
              <span className="num">{owned.length}</span> titles installed or queued on this terminal
            </p>
          </div>
          <div className="view-tools">
            <Clock3 size={14} className="faint" />
            <select
              className="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              aria-label="Sort library"
            >
              <option value="recent">Recently played</option>
              <option value="az">Title A–Z</option>
              <option value="playtime">Most played</option>
              <option value="size">Largest install</option>
            </select>
          </div>
        </div>

        {continuePlaying.length > 0 && (
          <section className="shelf">
            <div className="shelf-head">
              <div className="shelf-title"><i /> Continue playing</div>
              <button className="text-btn" onClick={() => showToast("Resumed your most recent session")}>
                <Play size={11} /> Resume last session
              </button>
            </div>
            <GridShelf games={continuePlaying} view="library" onAction={showToast} />
          </section>
        )}

        <section className="grid-section">
          <div className="shelf-head">
            <div className="shelf-title"><i /> All games</div>
            <span className="faint" style={{ fontSize: 11 }}>Hover a card for actions</span>
          </div>
          <GameGrid
            games={owned}
            variant="poster"
            view="library"
            onReset={resetFilters}
          />
        </section>
      </div>
    </>
  );
}
