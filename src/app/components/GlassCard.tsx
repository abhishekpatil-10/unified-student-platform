import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <div
      className={`bg-card backdrop-blur-xl rounded-3xl p-8 border border-border shadow-2xl hover:shadow-accent/10 transition-all ${className}`}
    >
      {children}
    </div>
  );
}
