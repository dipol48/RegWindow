import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { initialAuthState, useAuthStore } from "./store/authStore";

describe("RegWindow", () => {
  beforeEach(() => {
    window.location.hash = "#/";
    localStorage.clear();
    sessionStorage.clear();
    useAuthStore.setState({ ...initialAuthState, email: "", remember: false });
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("API unavailable")));
  });

  it("показывает только центрированную форму без дополнительных панелей", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "Вход в аккаунт" })).toBeInTheDocument();
    expect(screen.queryByText("SECURE CHANNEL")).not.toBeInTheDocument();
    expect(screen.queryByText("Сохранять сессию")).not.toBeInTheDocument();
    expect(screen.queryByText("Твой доступ.")).not.toBeInTheDocument();
    expect(screen.queryByRole("banner")).not.toBeInTheDocument();
    expect(screen.queryByRole("contentinfo")).not.toBeInTheDocument();
  });

  it("показывает ошибки при пустой отправке", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /^Войти$/ }));
    expect(await screen.findByText("Введите почту.")).toBeInTheDocument();
    expect(screen.getByText("Введите пароль.")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Почта" })).toHaveAttribute("aria-invalid", "true");
  });

  it("переключает видимость пароля", async () => {
    const user = userEvent.setup();
    render(<App />);
    const password = screen.getByLabelText("Пароль");
    expect(password).toHaveAttribute("type", "password");
    await user.click(screen.getByRole("button", { name: "Показать пароль" }));
    expect(password).toHaveAttribute("type", "text");
  });

  it("выполняет демо-вход и открывает защищённый профиль", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByRole("textbox", { name: "Почта" }), "demo@regwindow.ru");
    await user.type(screen.getByLabelText("Пароль"), "Neon2026!");
    await user.click(screen.getByRole("button", { name: /^Войти$/ }));
    expect(await screen.findByRole("heading", { name: /^Канал открыт$/ })).toBeInTheDocument();
    expect(screen.getByText("demo@regwindow.ru")).toBeInTheDocument();
    expect(useAuthStore.getState().isAuthenticated).toBe(true);
  });

  it("открывает страницу справки по прямому маршруту", async () => {
    window.location.hash = "#/help";
    render(<App />);
    expect(await screen.findByRole("heading", { name: "Демо-доступ" })).toBeInTheDocument();
    expect(screen.getByText("/api/session")).toBeInTheDocument();
  });
});
