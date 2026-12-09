import type { InputHTMLAttributes, ReactNode } from "react";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  endAdornment?: ReactNode;
}

export function TextField({ id, label, error, hint, endAdornment, ...props }: TextFieldProps) {
  const describedBy =
    [error ? `${id}-error` : "", hint ? `${id}-hint` : ""].filter(Boolean).join(" ") || undefined;
  const input = (
    <input id={id} aria-invalid={Boolean(error)} aria-describedby={describedBy} {...props} />
  );

  return (
    <div className="form-field" id={`${id}-field`}>
      <label htmlFor={id}>{label}</label>
      {endAdornment ? (
        <div className="password-control">
          {input}
          {endAdornment}
        </div>
      ) : (
        input
      )}
      {hint ? (
        <p className="field-hint" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
      <p className="field-error" id={`${id}-error`} aria-live="polite">
        {error}
      </p>
    </div>
  );
}
