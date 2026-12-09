export const STORAGE_KEY = "regwindow.remembered-email";

export interface StoredEmail {
  email: string;
  persistent: boolean;
}

export function storeEmail(
  email: string,
  persistent: boolean,
  local: Storage = localStorage,
  session: Storage = sessionStorage,
): void {
  local.removeItem(STORAGE_KEY);
  session.removeItem(STORAGE_KEY);
  (persistent ? local : session).setItem(STORAGE_KEY, email);
}

export function readStoredEmail(
  local: Storage = localStorage,
  session: Storage = sessionStorage,
): StoredEmail {
  const persistentEmail = local.getItem(STORAGE_KEY);
  if (persistentEmail) return { email: persistentEmail, persistent: true };
  return { email: session.getItem(STORAGE_KEY) ?? "", persistent: false };
}

export function clearSessionEmail(session: Storage = sessionStorage): void {
  session.removeItem(STORAGE_KEY);
}
