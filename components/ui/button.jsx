import React from "react";
import { cn } from "@/lib/utils";

export function Button({ 
  children, 
  className, 
  variant = "default",
  size = "default",
  ...props 
}) {
  const variants = {
    default: "bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600",
    outline: "border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white",
    ghost: "hover:bg-slate-800 text-slate-300",
  };

  const sizes = {
    default: "px-6 py-3",
    sm: "px-4 py-2 text-sm",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      className={cn(
        "rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

