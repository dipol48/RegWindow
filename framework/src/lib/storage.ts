export const STORAGE_KEY = "regwindow.remembered-email";

export interface StoredEmail {
  email: string;
  persistent: boolean;
}

export function storeEmail(email: string, persistent: boolean): void {
  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(STORAGE_KEY);
  (persistent ? localStorage : sessionStorage).setItem(STORAGE_KEY, email);
}

export function readStoredEmail(): StoredEmail {
  const persistentEmail = localStorage.getItem(STORAGE_KEY);
  if (persistentEmail) return { email: persistentEmail, persistent: true };
  return { email: sessionStorage.getItem(STORAGE_KEY) ?? "", persistent: false };
}

export function safeReadStoredEmail(): StoredEmail {
  try {
    return readStoredEmail();
  } catch {
    return { email: "", persistent: false };
  }
}
