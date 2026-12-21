import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  Check,
  Clock3,
  Download,
  Eye,
  HardDrive,
  Info,
  MoreHorizontal,
  Play,
  Plus,
  RotateCcw,
  Send,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  formatCount,
  formatLastPlayed,
  formatPlaytime,
  formatSize,
  type Game,
} from "../../clientData";
import type { HubView } from "../../clientStore";
import { KeyArt } from "./KeyArt";
import { Dropdown, cx } from "./uiBits";

function statusInfo(game: Game) {
  switch (game.state) {
    case "INSTALLED": return { label: "INSTALLED", kind: "installed", Icon: Check };
    case "UPDATE": return { label: "UPDATE", kind: "update", Icon: Download };
    case "QUEUED": return { label: "QUEUED", kind: "queued", Icon: Clock3 };
    default:
      if (game.tier === "FREE") return { label: "FREE", kind: "free", Icon: Sparkles };
      return { label: `${formatCount(game.activePlayers)} PLAYING`, kind: "count", Icon: Users };
  }
}

function primaryAction(game: Game, view: HubView) {
  if (view === "library") {
    if (game.state === "INSTALLED") {
      return game.playtimeMin > 0
        ? { label: "RESUME", Icon: RotateCcw, alt: false }
        : { label: "PLAY", Icon: Play, alt: false };
    }
    if (game.state === "UPDATE") return { label: "UPDATE", Icon: Download, alt: false };
    return { label: "QUEUE", Icon: Clock3, alt: true };
  }
  if (game.state === "CATALOG") {
    return game.tier === "FREE"
      ? { label: "QUEUE", Icon: Plus, alt: false }
      : { label: "REQUEST", Icon: Send, alt: true };
  }
  return { label: "DETAILS", Icon: Info, alt: true };
}

export function GameCard({
  game,
  variant,
  view,
  onAction,
}: {
  game: Game;
  variant: "poster" | "wide";
  view: HubView;
  onAction: (message: string) => void;
}) {
  const [preview, setPreview] = useState(false);
  const [muted, setMuted] = useState(true);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const style = {
    "--game-accent": game.accent,
    "--game-accent2": game.accent2,
  } as CSSProperties;

  const status = statusInfo(game);
  const action = primaryAction(game, view);

  function enter() {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPreview(true), 500);
  }
  function leave() {
    window.clearTimeout(timer.current);
    setPreview(false);
  }

  return (
    <article
      className="game-card"
      style={style}
      tabIndex={0}
      onMouseEnter={enter}
      onMouseLeave={leave}
      onFocus={enter}
      onBlur={leave}
      aria-label={game.title}
    >
      <div className={cx("gc-art", variant)}>
        <KeyArt game={game} showWord={false} />
        {preview && (
          <div className="gc-preview">
            <button
              className="mute-btn"
              aria-label={muted ? "Unmute preview" : "Mute preview"}
              onClick={() => setMuted((m) => !m)}
            >
              {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
            </button>
          </div>
        )}
        <span className="gc-status" data-kind={status.kind}>
          <status.Icon size={10} /> <span className="num">{status.label}</span>
        </span>
        {game.state === "CATALOG" && <span className="gc-tier num">{game.tier}</span>}
        <div className="gc-bottom">
          <div className="gc-name">{game.title}</div>
          <div className="gc-mini num">
            <span><Clock3 size={10} /> {formatPlaytime(game.playtimeMin)}</span>
            <i />
            <span><HardDrive size={10} /> {formatSize(game.sizeGb)}</span>
            <i />
            <span><Users size={10} /> {formatCount(game.activePlayers)}</span>
          </div>
        </div>
      </div>

      <div className="gc-drawer">
        <div className="gc-drawer-tags">
          {game.genres.slice(0, 2).map((genre) => (
            <span className="gc-tag" key={genre}>{genre}</span>
          ))}
        </div>
        <div className="gc-drawer-actions">
          <button
            className={cx("gc-primary", action.alt && "alt")}
            onClick={() => onAction(`${action.label} · ${game.title}`)}
          >
            <action.Icon size={12} /> {action.label}
          </button>
          <Dropdown
            trigger={(open, toggle) => (
              <button className="gc-more" aria-label="More options" aria-expanded={open} onClick={toggle}>
                <MoreHorizontal size={14} />
              </button>
            )}
          >
            {(close) => (
              <>
                <button className="pop-item" onClick={() => { close(); onAction(`Details · ${game.title}`); }}>
                  <Eye size={13} /> View details
                </button>
                <button className="pop-item" onClick={() => { close(); onAction(`Added to playlist · ${game.title}`); }}>
                  <Plus size={13} /> Add to playlist
                </button>
                <button className="pop-item" onClick={() => { close(); onAction(`Publisher · ${game.publisher}`); }}>
                  <Info size={13} /> Publisher info
                </button>
              </>
            )}
          </Dropdown>
        </div>
      </div>
    </article>
  );
}

export function GameListRow({
  game,
  view,
  onAction,
}: {
  game: Game;
  view: HubView;
  onAction: (message: string) => void;
}) {
  const status = statusInfo(game);
  const action = primaryAction(game, view);
  return (
    <tr>
      <td>
        <div className="list-name-cell">
          <span className="list-art" style={{ background: `linear-gradient(145deg, ${game.accent}, ${game.accent2})` }} />
          <span>
            <span className="list-name">{game.title}</span>
            <span className="list-pub" style={{ display: "block" }}>{game.publisher}</span>
          </span>
        </div>
      </td>
      <td className="num">{game.acronym}</td>
      <td>{game.genres.slice(0, 2).join(", ")}</td>
      <td>{game.launcher}</td>
      <td><span className="gc-status" data-kind={status.kind} style={{ position: "static" }}><status.Icon size={10} /> <span className="num">{status.label}</span></span></td>
      <td className="num">{formatPlaytime(game.playtimeMin)}</td>
      <td className="num">{formatLastPlayed(game.lastPlayedMin)}</td>
      <td className="num">{formatSize(game.sizeGb)}</td>
      <td className="num">{formatCount(game.activePlayers)}</td>
      <td>
        <button className={cx("gc-primary", action.alt && "alt")} style={{ width: 84, height: 28 }} onClick={() => onAction(`${action.label} · ${game.title}`)}>
          <action.Icon size={11} /> {action.label}
        </button>
      </td>
    </tr>
  );
}
