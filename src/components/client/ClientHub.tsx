import { useEffect, useRef } from "react";
import { CheckCircle2, Command, CornerDownLeft, Search, X } from "lucide-react";
import { GAMES, formatCount } from "../../clientData";
import { useClient } from "../../clientStore";
import { DiscoveryView } from "./DiscoveryView";
import { HubHeader } from "./HubHeader";
import { LibraryView } from "./LibraryView";
import { LoginScreen } from "./LoginScreen";
import { KeyArt } from "./KeyArt";

function CommandPalette() {
  const query = useClient((s) => s.filters.query);
  const setQuery = useClient((s) => s.setQuery);
  const setSearchOpen = useClient((s) => s.setSearchOpen);
  const showToast = useClient((s) => s.showToast);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const q = query.trim().toLowerCase();
  const results = (q
    ? GAMES.filter((g) => `${g.title} ${g.acronym} ${g.publisher}`.toLowerCase().includes(q))
    : GAMES
  ).slice(0, 8);

  function pick(title: string) {
    setSearchOpen(false);
    showToast(`Opened · ${title}`);
  }

  return (
    <div className="cmd-backdrop" onMouseDown={() => setSearchOpen(false)}>
      <div className="cmd" onMouseDown={(e) => e.stopPropagation()}>
        <div className="cmd-input-row">
          <Search size={17} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && results[0]) pick(results[0].title);
            }}
            placeholder="Search by title, acronym or publisher…"
          />
          <button className="text-btn" onClick={() => setSearchOpen(false)} aria-label="Close search"><X size={15} /></button>
        </div>
        <div className="cmd-list scroll-thin">
          {results.map((game) => (
            <button className="cmd-item" key={game.id} onClick={() => pick(game.title)}>
              <span style={{ width: 34, height: 46, borderRadius: 6, overflow: "hidden", flex: "0 0 auto" }}>
                <KeyArt game={game} showWord={false} />
              </span>
              <span>
                <span className="cmd-item-title" style={{ display: "block" }}>{game.title}</span>
                <span className="cmd-item-sub num">
                  {game.acronym} · {game.publisher} · {formatCount(game.activePlayers)} playing
                </span>
              </span>
              <CornerDownLeft size={13} style={{ marginLeft: "auto", color: "var(--faint)" }} />
            </button>
          ))}
          {results.length === 0 && (
            <div style={{ padding: 24, textAlign: "center", color: "var(--muted)", fontSize: 12 }}>
              No matches for “{query}”
            </div>
          )}
        </div>
        <div className="cmd-foot">
          <span><span className="kbd">↵</span> open</span>
          <span><span className="kbd">esc</span> close</span>
          <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 5 }}>
            <Command size={11} /> Nexus quick search
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ClientHub() {
  const account = useClient((s) => s.account);
  const view = useClient((s) => s.view);
  const searchOpen = useClient((s) => s.searchOpen);
  const setSearchOpen = useClient((s) => s.setSearchOpen);
  const toast = useClient((s) => s.toast);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        Boolean(target?.isContentEditable);
      if (
        ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") ||
        (event.key === "/" && !typing)
      ) {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape") setSearchOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [setSearchOpen]);

  return (
    <div className="client-root">
      <div className="client-layer login-layer" data-hidden={Boolean(account)}>
        <LoginScreen />
      </div>

      {account && (
        <div className="client-layer hub-layer">
          <HubHeader />
          {view === "library" ? <LibraryView /> : <DiscoveryView />}
        </div>
      )}

      {searchOpen && account && <CommandPalette />}
      {toast && (
        <div className="client-toast" role="status">
          <CheckCircle2 size={14} style={{ color: "#34d399" }} />
          {toast}
        </div>
      )}
    </div>
  );
}
