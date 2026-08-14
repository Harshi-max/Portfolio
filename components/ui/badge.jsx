import React from "react";
import { cn } from "@/lib/utils";

export function Badge({ children, className, variant = "default", ...props }) {
  const variants = {
    default: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    secondary: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    success: "bg-green-500/20 text-green-300 border-green-500/30",
    outline: "bg-transparent text-slate-300 border-slate-500/30 hover:border-slate-500/50",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium",
        "border backdrop-blur-sm",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

