"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

type Theme = "dark" | "light";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [showOverlay, setShowOverlay] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    // Match the theme applied by the document before hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(document.documentElement.classList.contains("light") ? "light" : "dark");
  }, []);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    const isLight = !root.classList.contains("light");
    const nextTheme = isLight ? "light" : "dark";
    root.classList.toggle("light", isLight);
    root.classList.toggle("dark", !isLight);
    setTheme(nextTheme);
    setShowOverlay(!reduceMotion);
    try {
      localStorage.setItem("theme", nextTheme);
    } catch {
      // Keep the current theme usable when storage is unavailable.
    }
  }, [reduceMotion]);

  const handleAnimationComplete = useCallback(() => {
    setShowOverlay(false);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <AnimatePresence>
        {showOverlay && !reduceMotion && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            onAnimationComplete={handleAnimationComplete}
            className="pointer-events-none fixed inset-0 z-[9999] bg-background"
          />
        )}
      </AnimatePresence>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}
