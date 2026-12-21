import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { RotateCcw, SearchX, TrendingUp } from "lucide-react";
import { GAMES, TRENDING_IDS, type Game } from "../../clientData";
import { useClient, type HubDensity, type HubView } from "../../clientStore";
import { GameCard, GameListRow } from "./GameCard";

type Variant = "poster" | "wide";

const GAP = 14;
const heightStyle = { height: "min(66vh, 720px)" } as CSSProperties;

function minColumn(variant: Variant, density: HubDensity) {
  if (variant === "wide") return density === "large" ? 300 : 220;
  return density === "large" ? 196 : 150;
}

function VirtualGrid({
  games,
  variant,
  view,
  density,
  onAction,
}: {
  games: Game[];
  variant: Variant;
  view: HubView;
  density: HubDensity;
  onAction: (message: string) => void;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(960);
  const [viewportHeight, setViewportHeight] = useState(620);
  const [scrollTop, setScrollTop] = useState(0);

  const gamesKey = `${games.length}:${games[0]?.id ?? ""}:${games[games.length - 1]?.id ?? ""}`;

  useEffect(() => {
    const element = viewportRef.current;
    if (!element) return;
    const observer = new ResizeObserver((entries) => {
      setWidth(entries[0].contentRect.width);
      setViewportHeight(entries[0].contentRect.height);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (viewportRef.current) viewportRef.current.scrollTop = 0;
    setScrollTop(0);
  }, [gamesKey, density, variant]);

  const columns = Math.max(1, Math.floor((width + GAP) / (minColumn(variant, density) + GAP)));
  const cardWidth = (width - GAP * (columns - 1)) / columns;
  const cardHeight = variant === "poster" ? cardWidth * 1.5 : cardWidth * (9 / 16);
  const rowHeight = cardHeight + GAP;
  const rowCount = Math.ceil(games.length / columns);

  const overscan = 2;
  const start = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
  const end = Math.min(rowCount, start + Math.ceil(viewportHeight / rowHeight) + overscan * 2);

  const rows: ReactNode[] = [];
  for (let row = start; row < end; row += 1) {
    const items = games.slice(row * columns, (row + 1) * columns);
    rows.push(
      <div
        className="grid-row"
        key={row}
        style={{
          top: row * rowHeight,
          height: cardHeight,
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        }}
      >
        {items.map((game) => (
          <GameCard key={game.id} game={game} variant={variant} view={view} onAction={onAction} />
        ))}
      </div>,
    );
  }

  return (
    <div
      className="grid-viewport scroll-thin"
      ref={viewportRef}
      style={heightStyle}
      onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
    >
      <div className="grid-inner" style={{ height: rowCount * rowHeight }}>{rows}</div>
    </div>
  );
}

function SkeletonGrid({ variant, density }: { variant: Variant; density: HubDensity }) {
  const min = minColumn(variant, density);
  return (
    <div className="grid-viewport scroll-thin" style={heightStyle}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))`, gap: GAP, padding: 2 }}>
        {Array.from({ length: 12 }, (_, i) => (
          <div className="skel-card" key={i}>
            <div
              className="skel art"
              style={{ aspectRatio: variant === "poster" ? "2 / 3" : "16 / 9" }}
            />
            <div className="skel skel-line" style={{ width: "72%" }} />
            <div className="skel skel-line" style={{ width: "46%", height: 7, marginTop: -4 }} />
          </div>
        ))}
      </div>
    </div>
  );
}

function ListGrid({ games, view, onAction }: { games: Game[]; view: HubView; onAction: (m: string) => void }) {
  return (
    <div className="grid-viewport scroll-thin" style={heightStyle}>
      <table className="list-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Code</th>
            <th>Genres</th>
            <th>Source</th>
            <th>Status</th>
            <th className="num">Playtime</th>
            <th className="num">Last played</th>
            <th className="num">Disk</th>
            <th className="num">Players</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {games.map((game) => (
            <GameListRow key={game.id} game={game} view={view} onAction={onAction} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EmptyState({ onReset, onAction }: { onReset: () => void; onAction: (m: string) => void }) {
  const trending = TRENDING_IDS.map((id) => GAMES.find((g) => g.id === id)).filter(Boolean) as Game[];
  return (
    <div>
      <div className="zero">
        <div className="zero-icon"><SearchX size={20} /></div>
        <h3>No games match those filters</h3>
        <p>Try a different search, or clear the active filters to see the full catalogue.</p>
        <button className="hero-cta" onClick={onReset}><RotateCcw size={13} /> Reset filters</button>
        <div className="zero-trend">
          <div className="shelf-title" style={{ marginBottom: 12 }}>
            <TrendingUp size={14} /> Trending right now
          </div>
          <div className="shelf-scroll">
            {trending.map((game) => (
              <div key={game.id} style={{ width: 168 }}>
                <GameCard game={game} variant="poster" view="discovery" onAction={onAction} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function GameGrid({
  games,
  variant,
  view,
  onReset,
}: {
  games: Game[];
  variant: Variant;
  view: HubView;
  onReset: () => void;
}) {
  const loading = useClient((s) => s.loading);
  const density = useClient((s) => s.density);
  const showToast = useClient((s) => s.showToast);

  if (loading) return <SkeletonGrid variant={variant} density={density} />;
  if (games.length === 0) return <EmptyState onReset={onReset} onAction={showToast} />;
  if (density === "list") return <ListGrid games={games} view={view} onAction={showToast} />;

  return (
    <VirtualGrid
      games={games}
      variant={variant}
      view={view}
      density={density}
      onAction={showToast}
    />
  );
}

export function GridShelf({
  games,
  view,
  onAction,
  cardWidth = 240,
}: {
  games: Game[];
  view: HubView;
  onAction: (m: string) => void;
  cardWidth?: number;
}) {
  return (
    <div className="shelf-scroll scroll-thin">
      {games.map((game) => (
        <div key={game.id} style={{ width: cardWidth }}>
          <GameCard game={game} variant="wide" view={view} onAction={onAction} />
        </div>
      ))}
    </div>
  );
}
