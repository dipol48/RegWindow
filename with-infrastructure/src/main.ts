import "./style.css";
import { authenticate, DEMO_CREDENTIALS, validateEmail, validatePassword } from "./auth";
import { clearSessionEmail, readStoredEmail, storeEmail } from "./storage";

const byId = <T extends HTMLElement>(id: string): T => {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Не найден элемент #${id}`);
  return element as T;
};

const form = byId<HTMLFormElement>("login-form");
const emailInput = byId<HTMLInputElement>("email");
const passwordInput = byId<HTMLInputElement>("password");
const rememberInput = byId<HTMLInputElement>("remember");
const loginButton = byId<HTMLButtonElement>("login-button");
const formMessage = byId<HTMLDivElement>("form-message");
const successPanel = byId<HTMLElement>("success-panel");
const authContent = byId<HTMLDivElement>("auth-content");
const sessionState = byId<HTMLSpanElement>("session-state");

const setFieldError = (
  input: HTMLInputElement,
  errorElement: HTMLElement,
  message: string,
): void => {
  input.setAttribute("aria-invalid", String(Boolean(message)));
  errorElement.textContent = message;
};

function showMessage(message: string, type: "info" | "error" | "success" = "info"): void {
  formMessage.textContent = message;
  formMessage.className = `form-message${type === "info" ? "" : ` is-${type}`}`;
}

function validateForm(): boolean {
  const emailError = validateEmail(emailInput.value);
  const passwordError = validatePassword(passwordInput.value);
  setFieldError(emailInput, byId("email-error"), emailError);
  setFieldError(passwordInput, byId("password-error"), passwordError);
  return !emailError && !passwordError;
}

function shakeForm(): void {
  form.classList.remove("is-shaking");
  void form.offsetWidth;
  form.classList.add("is-shaking");
}

function setLoading(isLoading: boolean): void {
  loginButton.disabled = isLoading;
  loginButton.classList.toggle("is-loading", isLoading);
  loginButton.setAttribute("aria-busy", String(isLoading));
}

function saveEmail(email: string, remember: boolean): void {
  try {
    storeEmail(email, remember);
  } catch {
    showMessage("Вход выполнен, но браузер запретил сохранение почты.");
  }
}

function restoreEmail(): void {
  try {
    const stored = readStoredEmail();
    emailInput.value = stored.email;
    rememberInput.checked = stored.persistent;
    if (stored.email) sessionState.textContent = "EMAIL SAVED";
  } catch {
    emailInput.value = "";
  }
}

function createConfetti(): void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["var(--color-accent)", "var(--cyan-400)", "var(--magenta-400)"];
  for (let index = 0; index < 28; index += 1) {
    const piece = document.createElement("span");
    const angle = (Math.PI * 2 * index) / 28;
    const distance = 110 + Math.random() * 180;
    piece.className = "confetti-piece";
    piece.style.setProperty(
      "--confetti-color",
      colors[index % colors.length] ?? "var(--color-accent)",
    );
    piece.style.setProperty("--confetti-x", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--confetti-y", `${Math.sin(angle) * distance + 100}px`);
    piece.style.setProperty("--confetti-rotate", `${index * 47}deg`);
    document.body.append(piece);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
  }
}

function showSuccess(email: string): void {
  byId("current-user").textContent = email;
  authContent.hidden = true;
  successPanel.hidden = false;
  sessionState.textContent = "ONLINE";
  successPanel.focus();
  createConfetti();
}

async function handleSubmit(event: SubmitEvent): Promise<void> {
  event.preventDefault();
  showMessage("");
  if (!validateForm()) {
    showMessage("Исправьте отмеченные поля и попробуйте снова.", "error");
    shakeForm();
    (emailInput.getAttribute("aria-invalid") === "true" ? emailInput : passwordInput).focus();
    return;
  }

  setLoading(true);
  const email = emailInput.value.trim().toLowerCase();
  const isValid = await authenticate({ email, password: passwordInput.value });
  setLoading(false);

  if (!isValid) {
    showMessage("Пара не совпала. Нажмите «Заполнить демо-данные» и повторите вход.", "error");
    shakeForm();
    passwordInput.select();
    return;
  }

  saveEmail(email, rememberInput.checked);
  showSuccess(email);
}

function handleLogout(): void {
  try {
    clearSessionEmail();
  } catch {
    // Выход работает даже при отключённом хранилище.
  }
  passwordInput.value = "";
  successPanel.hidden = true;
  authContent.hidden = false;
  sessionState.textContent = "READY";
  showMessage("Сессия завершена. Сохранённая почта осталась только при вашем согласии.");
  emailInput.focus();
}

const handleFieldInput = (input: HTMLInputElement, errorId: string): void => {
  setFieldError(input, byId(errorId), "");
  showMessage("");
};

function createSnow(): void {
  const container = byId("snowfall");
  if (container.childElementCount) return;
  for (let index = 0; index < 24; index += 1) {
    const flake = document.createElement("span");
    flake.style.setProperty("--snow-x", `${(index * 41) % 100}%`);
    flake.style.setProperty("--snow-size", `${2 + (index % 4)}px`);
    flake.style.setProperty("--snow-duration", `${7 + (index % 6)}s`);
    flake.style.setProperty("--snow-delay", `${-index * 0.45}s`);
    container.append(flake);
  }
}

form.addEventListener("submit", (event) => void handleSubmit(event));
emailInput.addEventListener("input", () => handleFieldInput(emailInput, "email-error"));
passwordInput.addEventListener("input", () => handleFieldInput(passwordInput, "password-error"));
byId("logout-button").addEventListener("click", handleLogout);

const passwordToggle = byId<HTMLButtonElement>("password-toggle");
passwordToggle.addEventListener("click", () => {
  const showPassword = passwordInput.type === "password";
  passwordInput.type = showPassword ? "text" : "password";
  passwordToggle.setAttribute("aria-label", showPassword ? "Скрыть пароль" : "Показать пароль");
  passwordToggle.setAttribute("aria-pressed", String(showPassword));
});

byId("fill-demo").addEventListener("click", () => {
  emailInput.value = DEMO_CREDENTIALS.email;
  passwordInput.value = DEMO_CREDENTIALS.password;
  rememberInput.checked = true;
  setFieldError(emailInput, byId("email-error"), "");
  setFieldError(passwordInput, byId("password-error"), "");
  showMessage("Демо-данные заполнены. Можно входить.", "success");
  loginButton.focus();
});

document.querySelectorAll<HTMLButtonElement>("[data-provider]").forEach((button) => {
  button.addEventListener("click", () => {
    showMessage(
      `${button.dataset.provider ?? "Сервис"}: внешний вход не подключён в учебной демоверсии.`,
    );
  });
});

byId("forgot-button").addEventListener("click", () => {
  showMessage("Для демо используйте пароль Neon2026! — восстановление не отправляет письма.");
});

byId("help-button").addEventListener("click", () =>
  byId<HTMLDialogElement>("help-dialog").showModal(),
);

const snowToggle = byId<HTMLButtonElement>("snow-toggle");
snowToggle.addEventListener("click", () => {
  createSnow();
  const enabled = snowToggle.getAttribute("aria-pressed") !== "true";
  snowToggle.setAttribute("aria-pressed", String(enabled));
  snowToggle.textContent = enabled ? "Выключить снег" : "Включить снег";
  byId("snowfall").classList.toggle("is-active", enabled);
});

restoreEmail();
