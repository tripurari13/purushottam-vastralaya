/* Purushottam Vastralaya & Dresses — Input primitive
   Design System §5.2: Persistent labels, 44px min height, bronze border,
   burgundy focus ring, inline validation messages.
*/

import * as React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input({ label, error, helperText, className, id, ...props }, ref) {
    const inputId = id || label.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="flex flex-col gap-2">
        <label
          htmlFor={inputId}
          className="text-label font-medium text-text-primary mb-1"
        >
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={[
            "input-field",
            error ? "border-error focus:ring-error" : "",
            className,
          ].join(" ").trim()}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={
            error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined
          }
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className="text-xs text-error font-medium">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${inputId}-helper`} className="text-xs text-secondary">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
