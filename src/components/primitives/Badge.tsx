import React from "react";

export interface BadgeProps {
  tone?: "neutral" | "sale" | "inverse";
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ tone = "neutral", children }) => (
  <span className={`ds-badge ds-badge--${tone}`}>{children}</span>
);
