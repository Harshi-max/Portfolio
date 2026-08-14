import React from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        "w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg",
        "text-white placeholder:text-slate-400 focus:outline-none focus:ring-2",
        "focus:ring-blue-500 focus:border-transparent transition-all duration-300",
        className
      )}
      {...props}
    />
  );
}

