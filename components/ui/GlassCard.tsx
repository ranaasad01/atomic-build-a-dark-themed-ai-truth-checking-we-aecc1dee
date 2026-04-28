import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  onClick?: () => void;
}

export function GlassCard({
  children,
  className,
  hover = true,
  glow = false,
  onClick,
}: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "rounded-2xl",
        hover ? "glass-card" : "glass-card-static",
        glow && "shadow-accent-glow",
        onClick && "cursor-pointer",
        className
      )}
    >
      {children}
    </div>
  );
}
