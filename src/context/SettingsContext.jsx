import { createContext, useContext, useEffect, useMemo, useState } from "react";

const SettingsContext = createContext(null);

const STORAGE_KEY = "app-settings";
const DEFAULTS = { theme: "light", language: "en" };

export function SettingsProvider({ children }) {
  const [theme, setTheme] = useState(DEFAULTS.theme);
  const [language, setLanguage] = useState(DEFAULTS.language);

  // (2) Load from localStorage when app starts
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;

      const parsed = JSON.parse(raw);

      if (parsed?.theme === "light" || parsed?.theme === "dark") {
        setTheme(parsed.theme);
      }
      if (parsed?.language === "en" || parsed?.language === "th") {
        setLanguage(parsed.language);
      }
    } catch (e) {
      // ถ้า parse พัง ก็ใช้ค่า default ต่อไป
      console.error("Failed to load settings:", e);
    }
  }, []);

  // (3) Save to localStorage whenever theme/language changes
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ theme, language })
      );
    } catch (e) {
      console.error("Failed to save settings:", e);
    }
  }, [theme, language]);

  const resetSettings = () => {
    setTheme(DEFAULTS.theme);
    setLanguage(DEFAULTS.language);
  };

  const value = useMemo(
    () => ({
      theme,
      language,
      setTheme,
      setLanguage,
      resetSettings,
    }),
    [theme, language]
  );

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used inside SettingsProvider");
  return ctx;
}
