import React from "react";
import CustomCursor from "./animations/CustomCursor";
import { NavigationTransitionProvider } from "./animations/NavigationTransition";

export default function Layout({ children }) {
  return (
    <NavigationTransitionProvider>
      <CustomCursor />
      <div className="min-h-screen">
        {children}
      </div>
    </NavigationTransitionProvider>
  );
}

