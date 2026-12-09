export interface Credentials {
  email: string;
  password: string;
}

export const DEMO_CREDENTIALS: Readonly<Credentials> = Object.freeze({
  email: "demo@regwindow.ru",
  password: "Neon2026!",
});

export function validateEmail(value: string): string {
  const email = value.trim();
  if (!email) return "Введите почту.";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return "Проверьте формат: например, name@example.ru.";
  }
  return "";
}

export function validatePassword(value: string): string {
  if (!value) return "Введите пароль.";
  if (value.length < 8 || value.length > 64) return "Пароль должен содержать от 8 до 64 символов.";
  if (!/[a-zа-яё]/.test(value) || !/[A-ZА-ЯЁ]/.test(value) || !/\d/.test(value)) {
    return "Добавьте заглавную и строчную буквы и хотя бы одну цифру.";
  }
  return "";
}

export function isDemoCredentials(credentials: Credentials): boolean {
  return (
    credentials.email.trim().toLowerCase() === DEMO_CREDENTIALS.email &&
    credentials.password === DEMO_CREDENTIALS.password
  );
}

export async function authenticate(credentials: Credentials, delayMs = 650): Promise<boolean> {
  if (delayMs > 0) {
    await new Promise<void>((resolve) => window.setTimeout(resolve, delayMs));
  }
  return isDemoCredentials(credentials);
}
