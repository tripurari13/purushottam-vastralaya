/* Purushottam Vastralaya & Dresses — Button primitive
   Design System §5.1: Primary, Secondary, Quiet, Gold Accent, Destructive variants.
   No black. 44px min height. Visible focus. Accessible names.
*/

import * as React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "quiet" | "destructive";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const VARIANT_CLASSES: Record<string, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  quiet: "btn-quiet",
  destructive:
    "bg-error text-ivory px-6 py-3 rounded-md font-medium touch-target hover:bg-[#7E2E2A] active:bg-[#6A2522] focus-visible:ring-2 focus-visible:ring-error focus-visible:ring-offset-2 focus-visible:ring-offset-surface transition-colors",
};

const SIZE_CLASSES: Record<string, string> = {
  sm: "px-4 py-2 text-body-sm",
  md: "px-6 py-3 text-label",
  lg: "px-8 py-4 text-body-lg",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button({ variant = "primary", size = "md", isLoading = false, leftIcon, rightIcon, className, disabled, ...props }, ref) {
    return (
      <button
        ref={ref}
        className={[
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
          "inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-200 ease-out",
          disabled ? "opacity-60 pointer-events-none" : "",
          className,
        ].join(" ").trim()}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin h-4 w-4 text-current"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span className="sr-only">Loading…</span>
          </>
        ) : (
          <>
            {leftIcon && <span className="shrink-0">{leftIcon}</span>}
            {props.children}
            {rightIcon && <span className="shrink-0">{rightIcon}</span>}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
