import { afterEach, describe, expect, it, vi } from "vitest";
import { authenticateWithFallback, MISSING_API_ENDPOINT } from "./api";
import { DEMO_CREDENTIALS } from "./validation";

afterEach(() => vi.unstubAllGlobals());

describe("API fallback", () => {
  it("перехватывает отсутствие API и проверяет демо-данные локально", async () => {
    const fetchMock = vi.fn().mockRejectedValue(new Error("API unavailable"));
    vi.stubGlobal("fetch", fetchMock);
    await expect(authenticateWithFallback(DEMO_CREDENTIALS)).resolves.toEqual({
      ok: true,
      usedFallback: true,
    });
    expect(fetchMock).toHaveBeenCalledWith(MISSING_API_ENDPOINT);
  });
});
