import { describe, expect, it } from "vitest";
import { DEMO_CREDENTIALS, isDemoCredentials, validateEmail, validatePassword } from "./validation";

describe("validation", () => {
  it("проверяет почту", () => {
    expect(validateEmail("user@example.ru")).toBe("");
    expect(validateEmail("broken@")).not.toBe("");
    expect(validateEmail("")).not.toBe("");
  });

  it("проверяет длину и состав пароля", () => {
    expect(validatePassword(DEMO_CREDENTIALS.password)).toBe("");
    expect(validatePassword("short")).not.toBe("");
    expect(validatePassword("password1")).not.toBe("");
    expect(validatePassword("Password!")).not.toBe("");
  });

  it("точно сравнивает демо-данные", () => {
    expect(isDemoCredentials({ email: " DEMO@REGWINDOW.RU ", password: "Neon2026!" })).toBe(true);
    expect(isDemoCredentials({ ...DEMO_CREDENTIALS, password: "wrong" })).toBe(false);
  });
});
