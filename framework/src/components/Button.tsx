import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  loading?: boolean;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  loading = false,
  children,
  className = "",
  disabled = false,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${variant === "primary" ? "primary-button" : "secondary-button"}${loading ? " is-loading" : ""} ${className}`.trim()}
      aria-busy={loading || undefined}
      {...props}
      disabled={loading || disabled}
    >
      <span className="button-label">{children}</span>
      {variant === "primary" ? <span className="button-loader" aria-hidden="true" /> : null}
    </button>
  );
}
