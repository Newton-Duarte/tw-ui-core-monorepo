import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@utils/cn";

const buttonVariants = cva(
  "sw:inline-flex sw:focus-visible:ring-2 sw:focus-visible:outline-none sw:disabled:pointer-events-none sw:disabled:cursor-not-allowed sw:disabled:bg-gray-200 sw:disabled:text-slate-500 sw:cursor-pointer sw:items-center sw:justify-center sw:gap-2 sw:rounded-lg sw:font-medium sw:transition-colors",
  {
    variants: {
      variant: {
        primary:
          "sw:focus-visible:ring-brand-100 sw:bg-brand-900 sw:hover:bg-brand-950 sw:active:bg-brand-100 sw:active:border-brand-600 sw:active:text-brand-900 sw:text-white sw:active:border",
        secondary:
          "sw:focus-visible:ring-brand-100 sw:active:bg-brand-100 sw:active:border-brand-600 sw:active:text-brand-900 sw:border sw:border-slate-300 sw:bg-white sw:text-slate-700 sw:hover:bg-gray-50 sw:active:border",
        tertiary:
          "sw:border-brand-500 sw:text-brand-500 sw:hover:bg-brand-50 sw:active:bg-brand-100 sw:border-2",
        ghost: "sw:hover:bg-brand-50 sw:text-brand-500 sw:active:bg-brand-100",
        destructive:
          "sw:bg-red-500 sw:text-white sw:hover:bg-red-600 sw:active:bg-red-700",
        link: "sw:text-brand-500 sw:underline-offset-4 sw:hover:underline",
      },
      size: {
        sm: "sw:h-6 sw:px-3 sw:text-xs",
        md: "sw:h-8 sw:px-3 sw:text-xs",
        lg: "sw:text-md sw:h-10 sw:px-4",
        icon: "sw:h-10 sw:w-10",
      },
      fullWidth: {
        true: "sw:w-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      fullWidth,
      isLoading,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, fullWidth, className }))}
        ref={ref}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <svg
            className="h-4 w-4 animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
