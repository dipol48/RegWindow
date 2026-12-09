import { beforeEach, describe, expect, it } from "vitest";
import { clearSessionEmail, readStoredEmail, STORAGE_KEY, storeEmail } from "./storage";

class MemoryStorage implements Storage {
  private data = new Map<string, string>();
  get length(): number {
    return this.data.size;
  }
  clear(): void {
    this.data.clear();
  }
  getItem(key: string): string | null {
    return this.data.get(key) ?? null;
  }
  key(index: number): string | null {
    return [...this.data.keys()][index] ?? null;
  }
  removeItem(key: string): void {
    this.data.delete(key);
  }
  setItem(key: string, value: string): void {
    this.data.set(key, value);
  }
}

describe("email storage", () => {
  let local: MemoryStorage;
  let session: MemoryStorage;

  beforeEach(() => {
    local = new MemoryStorage();
    session = new MemoryStorage();
  });

  it("сохраняет только почту и различает тип хранилища", () => {
    storeEmail("demo@regwindow.ru", true, local, session);
    expect(local.getItem(STORAGE_KEY)).toBe("demo@regwindow.ru");
    expect(session.getItem(STORAGE_KEY)).toBeNull();
    expect(readStoredEmail(local, session)).toEqual({
      email: "demo@regwindow.ru",
      persistent: true,
    });
  });

  it("не смешивает постоянную и сессионную записи", () => {
    storeEmail("old@example.ru", true, local, session);
    storeEmail("new@example.ru", false, local, session);
    expect(local.getItem(STORAGE_KEY)).toBeNull();
    expect(readStoredEmail(local, session)).toEqual({ email: "new@example.ru", persistent: false });
    clearSessionEmail(session);
    expect(readStoredEmail(local, session).email).toBe("");
  });
});
