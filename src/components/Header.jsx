import { useSettings } from "../context/SettingsContext";

export default function Header() {
  const { language } = useSettings();

  const title = language === "th" ? "ยินดีต้อนรับ" : "Welcome";

  return (
    <header style={{ marginBottom: 16 }}>
      <h1 style={{ margin: 0 }}>{title}</h1>
    </header>
  );
}
