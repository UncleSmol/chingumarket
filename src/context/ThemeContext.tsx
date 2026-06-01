import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type AppTheme = "asian" | "light" | "dark";

interface ThemeContextValue {
  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;
  cycleTheme: () => void;
}

const THEMES: AppTheme[] = ["asian", "light", "dark"];
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const getInitialTheme = (): AppTheme => {
  if (typeof window === "undefined") return "asian";
  const stored = window.localStorage.getItem("chingu-theme") as AppTheme | null;
  return stored && THEMES.includes(stored) ? stored : "asian";
};

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setThemeState] = useState<AppTheme>(getInitialTheme);

  const setTheme = (nextTheme: AppTheme) => {
    setThemeState(nextTheme);
  };

  const cycleTheme = () => {
    setThemeState((current) => THEMES[(THEMES.indexOf(current) + 1) % THEMES.length]);
  };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("chingu-theme", theme);
  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme, cycleTheme }), [theme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
