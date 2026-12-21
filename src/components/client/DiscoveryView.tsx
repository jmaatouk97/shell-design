import { useMemo } from "react";
import { Compass, Info, Users } from "lucide-react";
import {
  COOP_IDS,
  FEATURED_ID,
  GAMES,
  POPULAR_IDS,
  formatCount,
  gameById,
} from "../../clientData";
import { selectGames, useClient } from "../../clientStore";
import { FilterBar } from "./FilterBar";
import { GameGrid, GridShelf } from "./GameGrid";
import { KeyArt } from "./KeyArt";

function resolve(ids: string[]) {
  return ids.map((id) => gameById(id)).filter(Boolean) as typeof GAMES;
}

export function DiscoveryView() {
  const filters = useClient((s) => s.filters);
  const sort = useClient((s) => s.sort);
  const setSort = useClient((s) => s.setSort);
  const resetFilters = useClient((s) => s.resetFilters);
  const showToast = useClient((s) => s.showToast);

  const featured = gameById(FEATURED_ID) ?? GAMES[0];
  const popular = useMemo(() => resolve(POPULAR_IDS), []);
  const coop = useMemo(() => resolve(COOP_IDS), []);
  const catalog = useMemo(() => selectGames(filters, sort), [filters, sort]);

  return (
    <>
      <FilterBar resultCount={catalog.length} />
      <div className="hub-content">
        <div className="view-head">
          <div>
            <h1 className="view-title">Discovery</h1>
            <p className="view-sub">Find something new to play on this terminal</p>
          </div>
          <div className="view-tools">
            <Compass size={14} className="faint" />
            <select
              className="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              aria-label="Sort catalogue"
            >
              <option value="recent">Recently played</option>
              <option value="az">Title A–Z</option>
              <option value="playtime">Most played</option>
              <option value="size">Largest install</option>
            </select>
          </div>
        </div>

        <section className="hero-banner">
          <KeyArt game={featured} kicker="Featured this week" />
          <div className="hero-info">
            <button className="hero-cta" onClick={() => showToast(`Details · ${featured.title}`)}>
              <Info size={13} /> Details
            </button>
            <button className="hero-ghost" onClick={() => showToast(`Added to queue · ${featured.title}`)}>
              Queue for install
            </button>
            <span className="gc-status" data-kind="installed" style={{ position: "static" }}>
              <Users size={10} /> <span className="num">{formatCount(featured.activePlayers)} playing</span>
            </span>
          </div>
        </section>

        <section className="shelf">
          <div className="shelf-head">
            <div className="shelf-title"><i /> Popular here</div>
            <button className="text-btn" onClick={() => showToast("Showing trending titles near PC-04")}>See all</button>
          </div>
          <GridShelf games={popular} view="discovery" onAction={showToast} />
        </section>

        <section className="shelf">
          <div className="shelf-head">
            <div className="shelf-title"><i /> Multiplayer &amp; Co-op</div>
            <button className="text-btn" onClick={() => showToast("Co-op shelf filtered")}>See all</button>
          </div>
          <GridShelf games={coop} view="discovery" onAction={showToast} />
        </section>

        <section className="grid-section">
          <div className="shelf-head">
            <div className="shelf-title"><i /> Full catalogue</div>
            <span className="faint num" style={{ fontSize: 11 }}>{catalog.length} titles</span>
          </div>
          <GameGrid
            games={catalog}
            variant="poster"
            view="discovery"
            onReset={resetFilters}
          />
        </section>
      </div>
    </>
  );
}
