import { useEffect, useState } from "react";
import {
  Bell,
  ChevronDown,
  Clock3,
  Compass,
  CookingPot,
  LibraryBig,
  LogOut,
  Monitor,
  Plus,
  Search,
  Wallet,
} from "lucide-react";
import {
  formatMoney,
  formatSession,
  type ClientAccount,
} from "../../clientData";
import { useClient } from "../../clientStore";
import { Dropdown, cx } from "./uiBits";

const NOTIFICATIONS = [
  { title: "Session running low", detail: "1h 32m remaining on PC-04", time: "now", tone: "warn" },
  { title: "Update complete", detail: "Counter-Strike 2 patched to 1.42.6", time: "12m", tone: "success" },
  { title: "Snack order ready", detail: "Pick up at the front counter", time: "34m", tone: "info" },
];

export function HubHeader() {
  const account = useClient((s) => s.account) as ClientAccount;
  const view = useClient((s) => s.view);
  const setView = useClient((s) => s.setView);
  const currency = useClient((s) => s.currency);
  const toggleCurrency = useClient((s) => s.toggleCurrency);
  const setSearchOpen = useClient((s) => s.setSearchOpen);
  const signOut = useClient((s) => s.signOut);
  const showToast = useClient((s) => s.showToast);

  const [remaining, setRemaining] = useState(account.sessionMinutesLeft);
  const [read, setRead] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setRemaining((m) => Math.max(0, m - 1)), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const unread = read ? 0 : 2;

  return (
    <header className="hub-header">
      <div className="hub-logo">
        <span className="hub-logo-mark"><Monitor size={14} /></span>
        NEXUS <em>/ {account.stationId}</em>
      </div>
      <div className="header-divider" />

      <div className="seg" role="tablist" aria-label="Browse mode">
        <button
          role="tab"
          aria-selected={view === "library"}
          data-active={view === "library"}
          onClick={() => setView("library")}
        >
          <LibraryBig size={14} /> Library
        </button>
        <button
          role="tab"
          aria-selected={view === "discovery"}
          data-active={view === "discovery"}
          onClick={() => setView("discovery")}
        >
          <Compass size={14} /> Discovery
        </button>
      </div>

      <div className="header-spacer" />

      <button className="search-trigger" onClick={() => setSearchOpen(true)}>
        <Search size={14} /> Search games…
        <span className="kbd">Ctrl K</span>
      </button>

      <Dropdown
        trigger={(open, toggle) => (
          <button className="icon-btn" aria-label="Notifications" aria-expanded={open} onClick={toggle}>
            <Bell size={16} />
            {unread > 0 && <span className="notif-dot" />}
          </button>
        )}
      >
        {(close) => (
          <div className="notif-pop">
            <div className="notif-head">
              <span className="pop-label" style={{ padding: 0 }}>Notifications</span>
              <button
                className="text-btn"
                onClick={() => { setRead(true); showToast("Notifications marked as read"); }}
              >
                Mark all read
              </button>
            </div>
            {NOTIFICATIONS.map((n) => (
              <div className="notif-item" key={n.title}>
                <span className={cx("notif-mark", n.tone)} />
                <div>
                  <div className="notif-title">{n.title}</div>
                  <div className="notif-detail">{n.detail}</div>
                  <div className="notif-time num">{n.time} ago</div>
                </div>
              </div>
            ))}
            <div className="pop-sep" />
            <button className="pop-item" onClick={() => { close(); showToast("You're all caught up"); }}>View activity</button>
          </div>
        )}
      </Dropdown>

      <Dropdown
        trigger={(open, toggle) => (
          <div
            className="acct-pill"
            role="button"
            tabIndex={0}
            aria-label="Account menu"
            aria-expanded={open}
            onClick={toggle}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggle();
              }
            }}
          >
            <span className="acct-avatar">{account.initials}</span>
            <span className="acct-meta">
              <span className="acct-name">{account.username}</span>
              <span className="acct-balance">
                <Clock3 size={11} />
                <span className="num">{formatSession(remaining)}</span>
                <span style={{ opacity: 0.4 }}>·</span>
                <span className="num">{formatMoney(account.balanceUsd, currency)}</span>
              </span>
            </span>
            <button
              className="currency-btn"
              title="Toggle currency"
              onClick={(e) => { e.stopPropagation(); toggleCurrency(); }}
            >
              {currency}
            </button>
            <ChevronDown className="acct-chevron" size={13} />
          </div>
        )}
      >
        {(close) => (
          <>
            <div className="pop-label">
              {account.username} · <span className="num">{account.memberId}</span>
            </div>
            <button className="pop-item" onClick={() => { close(); showToast("Snack menu opened (simulated)"); }}>
              <CookingPot size={14} /> Order snacks
            </button>
            <button className="pop-item" onClick={() => { close(); showToast("Top-up terminal opened (simulated)"); }}>
              <Plus size={14} /> Top up balance
            </button>
            <div className="pop-sep" />
            <button className="pop-item" onClick={() => { close(); showToast("Wallet: " + formatMoney(account.balanceUsd, currency)); }}>
              <Wallet size={14} /> Wallet <span className="num">{formatMoney(account.balanceUsd, currency)}</span>
            </button>
            <div className="pop-sep" />
            <button className="pop-item" onClick={() => { close(); signOut(); }}>
              <Monitor size={14} /> Lock screen
            </button>
            <button className="pop-item" data-danger="true" onClick={() => { close(); signOut(); }}>
              <LogOut size={14} /> Sign out
            </button>
          </>
        )}
      </Dropdown>
    </header>
  );
}
