import { Link } from "react-router-dom";
import { MISSING_API_ENDPOINT } from "../lib/api";
import { PageIntro } from "../components/PageIntro";

export function HelpPage() {
  return (
    <>
      <PageIntro
        title="Нужен доступ?"
        accent="Вот подсказка."
        copy="Демонстрация не требует регистрации и не отправляет пароль на сервер. Все данные остаются в текущем браузере."
        status="HELP"
      />
      <section className="auth-panel" aria-labelledby="help-title">
        <p className="eyebrow">QUICK START</p>
        <h2 id="help-title">Демо-доступ</h2>
        <p>
          Почта: <code>demo@regwindow.ru</code>
        </p>
        <p>
          Пароль: <code>Neon2026!</code>
        </p>
        <p className="help-copy">
          При входе выполняется намеренный запрос к отсутствующему{" "}
          <code>{MISSING_API_ENDPOINT}</code>. Ошибка перехватывается, после чего включается
          локальная проверка.
        </p>
        <p className="help-copy">
          Вход через соцсети — демонстрационная заглушка. Снег включается в подвале страницы.
        </p>
        <Link className="primary-button" to="/">
          Вернуться ко входу
        </Link>
      </section>
    </>
  );
}
