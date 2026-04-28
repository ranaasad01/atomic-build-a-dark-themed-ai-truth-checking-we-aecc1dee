import React from "react";
import { cn } from "@/lib/utils";
import type { TierType } from "@/lib/mock-data";

interface BadgeProps {
  tier: TierType | string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const tierClassMap: Record<string, string> = {
  "Established Fact": "tier-fact",
  "Personal Opinion": "tier-opinion",
  "Unsupported Claim": "tier-unsupported",
  Measured: "tier-measured",
  Contested: "tier-contested",
  Opinion: "tier-opinion",
  Unsupported: "tier-unsupported",
};

const sizeMap = {
  sm: "text-xs px-2 py-0.5",
  md: "text-xs px-3 py-1",
  lg: "text-sm px-4 py-1.5",
};

export function TierBadge({ tier, size = "md", className }: BadgeProps) {
  const tierClass = tierClassMap[tier] || "tier-contested";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-mono font-semibold tracking-wide",
        tierClass,
        sizeMap[size],
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
      {tier}
    </span>
  );
}

interface GenericBadgeProps {
  children: React.ReactNode;
  variant?: "purple" | "green" | "yellow" | "red" | "gray";
  className?: string;
}

export function Badge({ children, variant = "purple", className }: GenericBadgeProps) {
  const variantMap = {
    purple: "bg-accent-purple/10 text-accent-purple border border-accent-purple/30",
    green: "bg-tier-fact/10 text-tier-fact border border-tier-fact/30",
    yellow: "bg-tier-opinion/10 text-tier-opinion border border-tier-opinion/30",
    red: "bg-tier-unsupported/10 text-tier-unsupported border border-tier-unsupported/30",
    gray: "bg-white/5 text-white/60 border border-white/10",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center text-xs font-semibold px-2.5 py-0.5 rounded-full",
        variantMap[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
