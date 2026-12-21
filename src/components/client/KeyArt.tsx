import type { CSSProperties } from "react";
import type { Game } from "../../clientData";

/**
 * Cinematic key art made entirely from layered CSS gradients — no external
 * image assets, so the demo works offline and on GitHub Pages.
 */
export function KeyArt({
  game,
  className = "",
  kicker,
  showWord = true,
}: {
  game: Game;
  className?: string;
  kicker?: string;
  showWord?: boolean;
}) {
  const style = {
    "--ka-a": game.accent,
    "--ka-b": game.accent2,
    "--ka-seed": game.seed,
  } as CSSProperties;

  return (
    <div className={`ka ${className}`} style={style}>
      <div className="ka-orb" />
      <div className="ka-shard" />
      <div className="ka-vignette" />
      {showWord && (
        <div className="ka-content">
          <span className="ka-kicker">{kicker ?? game.publisher}</span>
          <strong className="ka-word">
            {game.title}
            <small>{game.genres.slice(0, 2).join(" · ")}</small>
          </strong>
        </div>
      )}
    </div>
  );
}
