import { forwardRef, useImperativeHandle, useState } from "react";
import type { FormEvent } from "react";
import { Eye, EyeOff, Globe2, Orbit } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { DEMO_CREDENTIALS, validateEmail, validatePassword } from "../lib/validation";
import { useAuthStore } from "../store/authStore";
import { Button } from "./Button";
import { Checkbox } from "./Checkbox";
import { TextField } from "./TextField";

export interface AuthFormHandle {
  fillDemo: () => void;
}

type MessageType = "info" | "error" | "success";

export const AuthForm = forwardRef<AuthFormHandle>(function AuthForm(_, ref) {
  const navigate = useNavigate();
  const {
    email: storedEmail,
    remember: storedRemember,
    status,
    message,
    login,
    clearMessage,
  } = useAuthStore();
  const [email, setEmail] = useState(storedEmail);
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(storedRemember);
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [notice, setNotice] = useState("");
  const [noticeType, setNoticeType] = useState<MessageType>("info");
  const [shake, setShake] = useState(false);
  const loading = status === "loading";

  const showNotice = (text: string, type: MessageType = "info") => {
    setNotice(text);
    setNoticeType(type);
    clearMessage();
  };

  const fillDemo = () => {
    setEmail(DEMO_CREDENTIALS.email);
    setPassword(DEMO_CREDENTIALS.password);
    setRemember(true);
    setEmailError("");
    setPasswordError("");
    showNotice("Демо-данные заполнены. Можно входить.", "success");
    document.getElementById("login-button")?.focus();
  };

  useImperativeHandle(ref, () => ({ fillDemo }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice("");
    const nextEmailError = validateEmail(email);
    const nextPasswordError = validatePassword(password);
    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    if (nextEmailError || nextPasswordError) {
      showNotice("Исправьте отмеченные поля и попробуйте снова.", "error");
      setShake(true);
      document.getElementById(nextEmailError ? "email" : "password")?.focus();
      return;
    }

    const succeeded = await login({ email, password }, remember);
    if (succeeded) {
      navigate("/profile");
    } else {
      setShake(true);
      document.getElementById("password")?.focus();
    }
  };

  const visibleMessage = notice || message;
  const visibleType = notice
    ? noticeType
    : status === "error"
      ? "error"
      : status === "success"
        ? "success"
        : "info";

  return (
    <div id="auth-content">
      <div className="social-buttons" aria-label="Вход через внешние сервисы">
        <button
          className="social-button"
          type="button"
          onClick={() => showNotice("Google: внешний вход не подключён в учебной демоверсии.")}
        >
          <Globe2 aria-hidden="true" /> Google
        </button>
        <button
          className="social-button"
          type="button"
          onClick={() => showNotice("Яндекс: внешний вход не подключён в учебной демоверсии.")}
        >
          <Orbit aria-hidden="true" /> Яндекс
        </button>
      </div>

      <div className="divider">
        <span>или по почте</span>
      </div>

      <form
        id="login-form"
        className={shake ? "is-shaking" : ""}
        onSubmit={(event) => void handleSubmit(event)}
        onAnimationEnd={() => setShake(false)}
        noValidate
      >
        <TextField
          id="email"
          name="email"
          label="Почта"
          type="email"
          inputMode="email"
          autoComplete="username"
          placeholder="name@example.ru"
          maxLength={254}
          required
          value={email}
          error={emailError}
          onChange={(event) => {
            setEmail(event.target.value);
            setEmailError("");
            setNotice("");
          }}
        />
        <TextField
          id="password"
          name="password"
          label="Пароль"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          placeholder="Минимум 8 символов"
          minLength={8}
          maxLength={64}
          required
          value={password}
          error={passwordError}
          hint="Заглавная и строчная буквы, хотя бы одна цифра."
          endAdornment={
            <button
              className="password-toggle"
              type="button"
              aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((visible) => !visible)}
            >
              {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
            </button>
          }
          onChange={(event) => {
            setPassword(event.target.value);
            setPasswordError("");
            setNotice("");
          }}
        />
        <div className="form-options">
          <Checkbox
            id="remember"
            name="remember"
            label="Сохранять сессию"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
          />
          <button
            className="text-button"
            type="button"
            onClick={() =>
              showNotice(
                "Для демо используйте пароль Neon2026! — восстановление не отправляет письма.",
              )
            }
          >
            Забыли пароль?
          </button>
        </div>
        <Button id="login-button" type="submit" loading={loading}>
          Войти
        </Button>
        <div
          className={`form-message${visibleType === "info" ? "" : ` is-${visibleType}`}`}
          role="status"
          aria-live="polite"
          tabIndex={-1}
        >
          {visibleMessage}
        </div>
      </form>
    </div>
  );
});
