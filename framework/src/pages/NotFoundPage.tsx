import { Link } from "react-router-dom";
import { PageIntro } from "../components/PageIntro";

export function NotFoundPage() {
  return (
    <>
      <PageIntro
        title="Неверный адрес."
        accent="Такого окна нет."
        copy="Маршрут не найден. Вернитесь к форме и продолжите с демонстрационными данными."
        status="404"
      />
      <section className="auth-panel">
        <h2>Страница не найдена</h2>
        <Link className="primary-button" to="/">
          К форме входа
        </Link>
      </section>
    </>
  );
}
