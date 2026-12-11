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
const loginButton = byId("login-button");
const formMessage = byId("form-message");
const successPanel = byId("success-panel");
const authContent = byId("auth-content");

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

function saveEmail(email) {
  try {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.setItem(STORAGE_KEY, email);
  } catch {
    showMessage("Вход выполнен, но браузер запретил сохранение почты.", "info");
  }
}

function restoreEmail() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return sessionStorage.getItem(STORAGE_KEY) || "";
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
    showMessage("Пара не совпала. Проверьте демо-данные и повторите вход.", "error");
    shakeForm();
    passwordInput.select();
    return;
  }

  saveEmail(email);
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
  showMessage("Сессия завершена.");
  emailInput.focus();
}

const handleFieldInput = (input, errorId) => {
  setFieldError(input, byId(errorId), "");
  showMessage("");
};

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

document.querySelectorAll("[data-provider]").forEach((button) => {
  button.addEventListener("click", () => {
    showMessage(`${button.dataset.provider}: внешний вход не подключён в учебной демоверсии.`);
  });
});

byId("forgot-button").addEventListener("click", () => {
  showMessage("Для демо используйте пароль Neon2026! — восстановление не отправляет письма.");
});

emailInput.value = restoreEmail();
