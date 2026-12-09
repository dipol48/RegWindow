import { describe, expect, it } from "vitest";
import {
  DEMO_CREDENTIALS,
  authenticate,
  isDemoCredentials,
  validateEmail,
  validatePassword,
} from "./auth";

describe("validateEmail", () => {
  it("принимает корректную почту и отклоняет неполный адрес", () => {
    expect(validateEmail(" user@example.ru ")).toBe("");
    expect(validateEmail("user@")).not.toBe("");
    expect(validateEmail("")).not.toBe("");
  });
});

describe("validatePassword", () => {
  it("проверяет длину и состав пароля", () => {
    expect(validatePassword(DEMO_CREDENTIALS.password)).toBe("");
    expect(validatePassword("short")).not.toBe("");
    expect(validatePassword("password1")).not.toBe("");
    expect(validatePassword("PASSWORD1")).not.toBe("");
    expect(validatePassword("Password!")).not.toBe("");
  });
});

describe("demo authentication", () => {
  it("сравнивает почту без учёта регистра, но пароль точно", async () => {
    expect(
      isDemoCredentials({ email: " DEMO@REGWINDOW.RU ", password: DEMO_CREDENTIALS.password }),
    ).toBe(true);
    expect(isDemoCredentials({ ...DEMO_CREDENTIALS, password: "wrong" })).toBe(false);
    await expect(authenticate(DEMO_CREDENTIALS, 0)).resolves.toBe(true);
  });
});
