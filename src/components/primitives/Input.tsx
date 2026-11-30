import React, { useId } from "react";

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  /** Follow brand default (Maiden Home = underline, Albany Park = box) or force a variant */
  variant?: "brand-default" | "underline" | "box";
  helperText?: string;
  errorMessage?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  variant = "brand-default",
  helperText,
  errorMessage,
  id,
  className = "",
  ...rest
}) => {
  const autoId = useId();
  const inputId = id || autoId;
  const descId = `${inputId}-desc`;
  const hasError = Boolean(errorMessage);

  const inputClasses = [
    "ds-input",
    variant === "underline" ? "ds-input--underline" : "",
    variant === "box" ? "ds-input--box" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="ds-field">
      <label className="ds-field__label" htmlFor={inputId}>
        {label}
      </label>
      <input
        id={inputId}
        className={inputClasses}
        aria-invalid={hasError || undefined}
        aria-describedby={helperText || errorMessage ? descId : undefined}
        {...rest}
      />
      {hasError ? (
        <span id={descId} className="ds-field__error" role="alert">
          {errorMessage}
        </span>
      ) : helperText ? (
        <span id={descId} className="ds-field__helper">
          {helperText}
        </span>
      ) : null}
    </div>
  );
};
