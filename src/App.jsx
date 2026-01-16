import Header from "./components/Header";
import SettingsPanel from "./components/SettingsPanel";
import PreviewCard from "./components/PreviewCard";
import { useSettings } from "./context/SettingsContext";

export default function App() {
  const { theme } = useSettings();
  const isDark = theme === "dark";

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        background: isDark ? "#111" : "#f6f6f6",
        color: isDark ? "#f6f6f6" : "#111",
        transition: "all 150ms ease",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        padding: 24,
        boxSizing: "border-box",
      }}
    >
      <div style={{ width: "100%", maxWidth: 720, display: "grid", gap: 16 }}>
        <Header />
        <SettingsPanel />
        <PreviewCard />
      </div>
    </div>
  );
}
