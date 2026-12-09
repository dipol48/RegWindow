"use strict";

const DEMO_CREDENTIALS = Object.freeze({
  email: "demo@regwindow.ru",
  password: "Neon2026!",
});
const STORAGE_KEY = "regwindow.remembered-email";
const byId = (id) => document.getElementById(id);

const form = byId("login-form");
const emailInput = byId("email");
const passwordInput = byId("password");
const rememberInput = byId("remember");
const loginButton = byId("login-button");
const formMessage = byId("form-message");
const successPanel = byId("success-panel");
const authContent = byId("auth-content");
const sessionState = byId("session-state");

function validateEmail(value) {
  const email = value.trim();
  if (!email) return "Введите почту.";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return "Проверьте формат: например, name@example.ru.";
  }
  return "";
}

function validatePassword(value) {
  if (!value) return "Введите пароль.";
  if (value.length < 8 || value.length > 64) return "Пароль должен содержать от 8 до 64 символов.";
  if (!/[a-zа-яё]/.test(value) || !/[A-ZА-ЯЁ]/.test(value) || !/\d/.test(value)) {
    return "Добавьте заглавную и строчную буквы и хотя бы одну цифру.";
  }
  return "";
}

const setFieldError = (input, errorElement, message) => {
  input.setAttribute("aria-invalid", String(Boolean(message)));
  errorElement.textContent = message;
};

function showMessage(message, type = "info") {
  formMessage.textContent = message;
  formMessage.className = `form-message${type === "info" ? "" : ` is-${type}`}`;
}

function validateForm() {
  const emailError = validateEmail(emailInput.value);
  const passwordError = validatePassword(passwordInput.value);
  setFieldError(emailInput, byId("email-error"), emailError);
  setFieldError(passwordInput, byId("password-error"), passwordError);
  return !emailError && !passwordError;
}

function shakeForm() {
  form.classList.remove("is-shaking");
  void form.offsetWidth;
  form.classList.add("is-shaking");
}

function setLoading(isLoading) {
  loginButton.disabled = isLoading;
  loginButton.classList.toggle("is-loading", isLoading);
  loginButton.setAttribute("aria-busy", String(isLoading));
}

function saveEmail(email, remember) {
  try {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem(STORAGE_KEY, email);
  } catch {
    showMessage("Вход выполнен, но браузер запретил сохранение почты.", "info");
  }
}

function restoreEmail() {
  try {
    const persistentEmail = localStorage.getItem(STORAGE_KEY);
    const sessionEmail = sessionStorage.getItem(STORAGE_KEY);
    if (persistentEmail) rememberInput.checked = true;
    return persistentEmail || sessionEmail || "";
  } catch {
    return "";
  }
}

function createConfetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["var(--color-accent)", "var(--cyan-400)", "var(--magenta-400)"];
  for (let index = 0; index < 28; index += 1) {
    const piece = document.createElement("span");
    const angle = (Math.PI * 2 * index) / 28;
    const distance = 110 + Math.random() * 180;
    piece.className = "confetti-piece";
    piece.style.setProperty("--confetti-color", colors[index % colors.length]);
    piece.style.setProperty("--confetti-x", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--confetti-y", `${Math.sin(angle) * distance + 100}px`);
    piece.style.setProperty("--confetti-rotate", `${index * 47}deg`);
    document.body.append(piece);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
  }
}

function showSuccess(email) {
  byId("current-user").textContent = email;
  authContent.hidden = true;
  successPanel.hidden = false;
  sessionState.textContent = "ONLINE";
  successPanel.focus();
  createConfetti();
}

async function handleSubmit(event) {
  event.preventDefault();
  showMessage("");
  if (!validateForm()) {
    showMessage("Исправьте отмеченные поля и попробуйте снова.", "error");
    shakeForm();
    (emailInput.getAttribute("aria-invalid") === "true" ? emailInput : passwordInput).focus();
    return;
  }

  setLoading(true);
  await new Promise((resolve) => window.setTimeout(resolve, 650));
  const email = emailInput.value.trim().toLowerCase();
  const isValid =
    email === DEMO_CREDENTIALS.email && passwordInput.value === DEMO_CREDENTIALS.password;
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

function handleLogout() {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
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

const handleFieldInput = (input, errorId) => {
  setFieldError(input, byId(errorId), "");
  showMessage("");
};

function createSnow() {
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

form.addEventListener("submit", handleSubmit);
emailInput.addEventListener("input", () => handleFieldInput(emailInput, "email-error"));
passwordInput.addEventListener("input", () => handleFieldInput(passwordInput, "password-error"));
byId("logout-button").addEventListener("click", handleLogout);

byId("password-toggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const showPassword = passwordInput.type === "password";
  passwordInput.type = showPassword ? "text" : "password";
  button.setAttribute("aria-label", showPassword ? "Скрыть пароль" : "Показать пароль");
  button.setAttribute("aria-pressed", String(showPassword));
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

document.querySelectorAll("[data-provider]").forEach((button) => {
  button.addEventListener("click", () => {
    showMessage(`${button.dataset.provider}: внешний вход не подключён в учебной демоверсии.`);
  });
});

byId("forgot-button").addEventListener("click", () => {
  showMessage("Для демо используйте пароль Neon2026! — восстановление не отправляет письма.");
});

byId("help-button").addEventListener("click", () => byId("help-dialog").showModal());

byId("snow-toggle").addEventListener("click", (event) => {
  createSnow();
  const button = event.currentTarget;
  const enabled = button.getAttribute("aria-pressed") !== "true";
  button.setAttribute("aria-pressed", String(enabled));
  button.textContent = enabled ? "Выключить снег" : "Включить снег";
  byId("snowfall").classList.toggle("is-active", enabled);
});

emailInput.value = restoreEmail();
if (emailInput.value) sessionState.textContent = "EMAIL SAVED";
