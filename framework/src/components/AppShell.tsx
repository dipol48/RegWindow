import { Outlet } from "react-router-dom";

export function AppShell() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Перейти к содержимому
      </a>
      <div className="ambient-glow" aria-hidden="true" />
      <div className="page-shell">
        <main className="auth-layout" id="main-content">
          <Outlet />
        </main>
      </div>
    </>
  );
}
