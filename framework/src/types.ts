export interface Credentials {
  email: string;
  password: string;
}

export interface AuthResult {
  ok: boolean;
  usedFallback: boolean;
}

export type AuthStatus = "idle" | "loading" | "success" | "error";
