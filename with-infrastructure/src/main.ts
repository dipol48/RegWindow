import "./style.css";
import { authenticate, validateEmail, validatePassword } from "./auth";
import { clearSessionEmail, readStoredEmail, storeEmail } from "./storage";

const byId = <T extends HTMLElement>(id: string): T => {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Не найден элемент #${id}`);
  return element as T;
};

const form = byId<HTMLFormElement>("login-form");
const emailInput = byId<HTMLInputElement>("email");
const passwordInput = byId<HTMLInputElement>("password");
const loginButton = byId<HTMLButtonElement>("login-button");
const formMessage = byId<HTMLDivElement>("form-message");
const successPanel = byId<HTMLElement>("success-panel");
const authContent = byId<HTMLDivElement>("auth-content");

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

function saveEmail(email: string): void {
  try {
    storeEmail(email, false);
  } catch {
    showMessage("Вход выполнен, но браузер запретил сохранение почты.");
  }
}

function restoreEmail(): void {
  try {
    emailInput.value = readStoredEmail().email;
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
    showMessage("Пара не совпала. Проверьте демо-данные и повторите вход.", "error");
    shakeForm();
    passwordInput.select();
    return;
  }

  saveEmail(email);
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
  showMessage("Сессия завершена.");
  emailInput.focus();
}

const handleFieldInput = (input: HTMLInputElement, errorId: string): void => {
  setFieldError(input, byId(errorId), "");
  showMessage("");
};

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

restoreEmail();
