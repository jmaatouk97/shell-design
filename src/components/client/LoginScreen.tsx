import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Monitor,
  Power,
  RotateCw,
  ShieldCheck,
  User,
  Wifi,
} from "lucide-react";
import { DEMO_ACCOUNT, GAMES, formatCount } from "../../clientData";
import { useClient } from "../../clientStore";
import { KeyArt } from "./KeyArt";
import { Dropdown } from "./uiBits";

interface FieldErrors {
  username?: string;
  password?: string;
}

export function LoginScreen() {
  const login = useClient((s) => s.login);
  const authError = useClient((s) => s.authError);
  const remember = useClient((s) => s.remember);
  const setRemember = useClient((s) => s.setRemember);
  const showToast = useClient((s) => s.showToast);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [activeArt, setActiveArt] = useState(0);
  const userRef = useRef<HTMLInputElement>(null);

  const artGames = [GAMES[0], GAMES[9], GAMES[4], GAMES[30]];

  useEffect(() => {
    userRef.current?.focus();
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => setActiveArt((i) => (i + 1) % artGames.length), 7000);
    return () => window.clearInterval(id);
  }, [artGames.length]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const errors: FieldErrors = {};
    if (!username.trim()) errors.username = "Username or email is required";
    if (!password) errors.password = "Password is required";
    setFieldErrors(errors);
    if (Object.keys(errors).length) return;
    login(username, password);
  }

  return (
    <div className="lock-screen">
      <div className="lock-backdrop">
        {artGames.map((game, index) => (
          <div className="lock-art" key={game.id} data-active={index === activeArt}>
            <KeyArt game={game} kicker="Now playing on station PC-04" />
          </div>
        ))}
      </div>
      <div className="lock-scrim" />
      <div className="lock-grain" />

      <div className="lock-brand">
        <span className="lock-brand-mark"><ShieldCheck size={15} /></span>
        <strong>NEXUS</strong>
        <span>/ client access</span>
      </div>

      <form className="lock-card" onSubmit={submit} noValidate>
        <div className="lock-eyebrow">Member terminal</div>
        <h1 className="lock-title">Welcome back</h1>
        <p className="lock-sub">Sign in to manage your library, sessions and balance.</p>

        {authError && (
          <div className="lock-form-error" role="alert">
            <AlertCircle size={14} /> <span>{authError}</span>
          </div>
        )}

        <div className="lock-field">
          <label className="lock-label" htmlFor="client-user">Username / Email</label>
          <div className="lock-input-wrap" data-error={Boolean(fieldErrors.username)}>
            <User size={15} />
            <input
              ref={userRef}
              id="client-user"
              className="lock-input"
              placeholder="ghostbyte"
              autoComplete="username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (fieldErrors.username) setFieldErrors((f) => ({ ...f, username: undefined }));
              }}
            />
          </div>
          {fieldErrors.username && (
            <div className="lock-error"><AlertCircle size={12} /> {fieldErrors.username}</div>
          )}
        </div>

        <div className="lock-field">
          <label className="lock-label" htmlFor="client-pass">Password</label>
          <div className="lock-input-wrap" data-error={Boolean(fieldErrors.password)}>
            <Lock size={15} />
            <input
              id="client-pass"
              className="lock-input"
              type={visible ? "text" : "password"}
              placeholder="••••••••"
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) setFieldErrors((f) => ({ ...f, password: undefined }));
              }}
            />
            <button
              type="button"
              className="lock-eye"
              aria-label={visible ? "Hide password" : "Show password"}
              onClick={() => setVisible((v) => !v)}
            >
              {visible ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          {fieldErrors.password && (
            <div className="lock-error"><AlertCircle size={12} /> {fieldErrors.password}</div>
          )}
        </div>

        <div className="lock-row">
          <label className="lock-check">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            Keep me signed in
          </label>
          <button type="button" className="lock-link" onClick={() => showToast("Password reset is simulated in this demo")}>
            Forgot password?
          </button>
        </div>

        <button className="lock-cta" type="submit">
          SIGN IN <ArrowRight size={15} />
        </button>

        <div className="lock-hint">
          <span>Demo credentials</span>
          <span>
            <code>{DEMO_ACCOUNT.username}</code> / <code>{DEMO_ACCOUNT.password}</code>
          </span>
        </div>
      </form>

      <div className="lock-footnote">
        SECURE KIOSK SESSION · {formatCount(GAMES.length)} TITLES INDEXED · NEXUS CLIENT v2.4
      </div>

      <div className="lock-badge">
        <div className="lock-badge-top">
          <Monitor size={15} />
          <span className="station-id">{DEMO_ACCOUNT.stationId}</span>
          <span style={{ marginLeft: "auto" }} className="dot dot-live" />
        </div>
        <div className="lock-badge-sub"><Wifi size={12} /> Connected · 1.2 Gb/s · ready</div>
        <div className="lock-badge-actions">
          <button className="badge-action" onClick={() => showToast("Terminal restarted (simulated)")}>
            <RotateCw size={12} /> Restart
          </button>
          <Dropdown
            align="right"
            trigger={(open, toggle) => (
              <button className="badge-action danger" aria-expanded={open} onClick={toggle}>
                <Power size={12} /> Power
              </button>
            )}
          >
            {(close) => (
              <>
                <div className="pop-label">Terminal power</div>
                <button className="pop-item" onClick={() => { close(); showToast("Station locked (simulated)"); }}><Lock size={14} /> Lock station</button>
                <button className="pop-item" onClick={() => { close(); showToast("Restart requested (simulated)"); }}><RotateCw size={14} /> Restart station</button>
                <div className="pop-sep" />
                <button className="pop-item" data-danger="true" onClick={() => { close(); showToast("Shutdown requested (simulated)"); }}><Power size={14} /> Shut down</button>
              </>
            )}
          </Dropdown>
        </div>
      </div>
    </div>
  );
}
