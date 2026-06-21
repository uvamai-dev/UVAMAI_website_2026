import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
        {
          "bg-primary/10 text-primary-foreground ring-primary/20":
            variant === "default",
          "bg-secondary/10 text-secondary-foreground ring-secondary/20":
            variant === "secondary",
          "bg-destructive/10 text-destructive-foreground ring-destructive/20":
            variant === "destructive",
          "bg-background text-foreground ring-border": variant === "outline",
        },
        className
      )}
      {...props}
    />
  );
}
