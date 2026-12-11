import { AuthForm } from "../components/AuthForm";

export function LoginPage() {
  return (
    <section className="auth-panel" aria-labelledby="login-title">
      <div className="panel-heading">
        <h2 id="login-title">Вход в аккаунт</h2>
        <p>Выберите способ или используйте демонстрационную пару логин-пароль.</p>
      </div>
      <AuthForm />
    </section>
  );
}
