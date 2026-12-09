import type { AuthResult, Credentials } from "../types";
import { isDemoCredentials } from "./validation";

export const MISSING_API_ENDPOINT = "/api/session";

/** Намеренно обращается к отсутствующему API и безопасно включает локальный демо-режим. */
export async function authenticateWithFallback(credentials: Credentials): Promise<AuthResult> {
  let usedFallback = false;
  try {
    const response = await fetch(MISSING_API_ENDPOINT);
    await response.json();
  } catch {
    usedFallback = true;
  }

  await new Promise<void>((resolve) => window.setTimeout(resolve, 450));
  return { ok: isDemoCredentials(credentials), usedFallback };
}
