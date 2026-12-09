import { useRef } from "react";
import { AuthForm } from "../components/AuthForm";
import type { AuthFormHandle } from "../components/AuthForm";
import { Intro } from "../components/Intro";

export function LoginPage() {
  const formRef = useRef<AuthFormHandle>(null);

  return (
    <>
      <Intro onFillDemo={() => formRef.current?.fillDemo()} />
      <section className="auth-panel" aria-labelledby="login-title">
        <div className="panel-heading">
          <p className="eyebrow">SECURE CHANNEL</p>
          <h2 id="login-title">Вход в аккаунт</h2>
          <p>Выберите способ или используйте демонстрационную пару логин-пароль.</p>
        </div>
        <AuthForm ref={formRef} />
        <p className="privacy-note">
          Пароль используется только для проверки и нигде не сохраняется.
        </p>
      </section>
    </>
  );
}
