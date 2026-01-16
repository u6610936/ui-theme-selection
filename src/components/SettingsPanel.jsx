import { useSettings } from "../context/SettingsContext";

export default function SettingsPanel() {
  const { theme, language, setTheme, setLanguage, resetSettings } = useSettings();

  return (
    <section style={{ padding: 16, borderRadius: 12, border: "1px solid #ccc" }}>
      <h2 style={{ marginTop: 0 }}>Settings Panel</h2>

      <div style={{ display: "grid", gap: 12 }}>
        {/* Theme selector */}
        <div>
          <div style={{ marginBottom: 6 }}>Theme</div>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={() => setTheme("light")}
              aria-pressed={theme === "light"}
            >
              Light
            </button>
            <button
              onClick={() => setTheme("dark")}
              aria-pressed={theme === "dark"}
            >
              Dark
            </button>
          </div>
        </div>

        {/* Language selector */}
        <div>
          <div style={{ marginBottom: 6 }}>Language</div>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage("th")}
              aria-pressed={language === "th"}
            >
              TH
            </button>
          </div>
        </div>

        {/* Reset */}
        <div>
          <button onClick={resetSettings}>Reset</button>
        </div>
      </div>
    </section>
  );
}
