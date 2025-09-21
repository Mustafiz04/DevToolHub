import React from "react";
import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "default" | "primary" | "secondary" | "muted";
  className?: string;
}

const sizeClasses = {
  sm: "w-4 h-4",
  md: "w-6 h-6",
  lg: "w-8 h-8",
  xl: "w-12 h-12",
};

const variantClasses = {
  default: "text-foreground",
  primary: "text-primary",
  secondary: "text-secondary",
  muted: "text-muted-foreground",
};

export function LoadingSpinner({
  size = "md",
  variant = "default",
  className,
}: LoadingSpinnerProps) {
  return (
    <div
      className={cn(
        "inline-block animate-spin rounded-full border-2 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      role="status"
      aria-label="Loading..."
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
}

// Alternative implementation with dots
export function LoadingDots({
  size = "md",
  variant = "default",
  className,
}: LoadingSpinnerProps) {
  return (
    <div
      className={cn("flex space-x-1", className)}
      role="status"
      aria-label="Loading..."
    >
      <div
        className={cn(
          "animate-bounce rounded-full bg-current",
          sizeClasses[size],
          variantClasses[variant]
        )}
        style={{ animationDelay: "0ms" }}
      />
      <div
        className={cn(
          "animate-bounce rounded-full bg-current",
          sizeClasses[size],
          variantClasses[variant]
        )}
        style={{ animationDelay: "150ms" }}
      />
      <div
        className={cn(
          "animate-bounce rounded-full bg-current",
          sizeClasses[size],
          variantClasses[variant]
        )}
        style={{ animationDelay: "300ms" }}
      />
      <span className="sr-only">Loading...</span>
    </div>
  );
}

// Alternative implementation with pulse
export function LoadingPulse({
  size = "md",
  variant = "default",
  className,
}: LoadingSpinnerProps) {
  return (
    <div
      className={cn(
        "inline-block animate-pulse rounded-full bg-current",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      role="status"
      aria-label="Loading..."
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
}

// Export default as LoadingSpinner
export default LoadingSpinner;

// File location: components/ui/LoadingSpinner.tsx
