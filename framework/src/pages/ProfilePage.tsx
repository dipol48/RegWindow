import { Navigate, useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import { PageIntro } from "../components/PageIntro";
import { useAuthStore } from "../store/authStore";

export function ProfilePage() {
  const navigate = useNavigate();
  const { email, isAuthenticated, usedFallback, logout } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/" replace />;

  return (
    <>
      <PageIntro
        title="Канал открыт."
        accent="Профиль активен."
        copy="React-версия использует общее состояние авторизации, поэтому после перехода между страницами данные сессии не теряются."
        status="ONLINE"
      />
      <section className="auth-panel success-panel" aria-labelledby="success-title">
        <p className="success-mark" aria-hidden="true">
          ✓
        </p>
        <h2 id="success-title">Канал открыт</h2>
        <p>
          Вы вошли как <strong>{email}</strong>.
        </p>
        <dl className="profile-data">
          <div>
            <dt>Режим</dt>
            <dd>{usedFallback ? "Локальный fallback" : "API"}</dd>
          </div>
          <div>
            <dt>Пароль</dt>
            <dd>Не сохранён</dd>
          </div>
        </dl>
        <Button
          variant="secondary"
          type="button"
          onClick={() => {
            logout();
            navigate("/");
          }}
        >
          Завершить сессию
        </Button>
      </section>
    </>
  );
}
