import { ReactNode } from "react";
import { motion } from "motion/react";

interface GradientButtonProps {
  children: ReactNode;
  size?: "md" | "lg";
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}

export function GradientButton({
  children,
  size = "md",
  onClick,
  type = "button",
  className = ""
}: GradientButtonProps) {
  const sizeClasses = {
    md: "px-6 py-3",
    lg: "px-8 py-4",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      type={type}
      onClick={onClick}
      className={`relative ${sizeClasses[size]} rounded-2xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white overflow-hidden group ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute inset-0 blur-xl bg-gradient-to-r from-purple-600 to-cyan-600 opacity-50 group-hover:opacity-75 transition-opacity" />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
