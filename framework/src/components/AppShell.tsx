import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { Snowfall } from "./Snowfall";

export function AppShell() {
  const [snowEnabled, setSnowEnabled] = useState(false);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Перейти к содержимому
      </a>
      <div className="ambient-glow" aria-hidden="true" />
      <Snowfall enabled={snowEnabled} />
      <div className="page-shell">
        <header className="site-header">
          <Link className="brand" to="/" aria-label="RegWindow — на главную">
            REG<span>//</span>WINDOW
          </Link>
          <p className="header-status">
            <span className="status-dot" aria-hidden="true" /> LOCAL / DEMO
          </p>
        </header>
        <main className="auth-layout" id="main-content">
          <Outlet />
        </main>
        <footer className="site-footer">
          <span>RegWindow · 2026</span>
          <div className="footer-actions">
            <button
              className="text-button"
              type="button"
              aria-pressed={snowEnabled}
              onClick={() => setSnowEnabled((enabled) => !enabled)}
            >
              {snowEnabled ? "Выключить снег" : "Включить снег"}
            </button>
            <Link className="text-button" to="/help">
              Справка
            </Link>
          </div>
        </footer>
      </div>
    </>
  );
}
