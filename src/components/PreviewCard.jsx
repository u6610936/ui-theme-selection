import { useSettings } from "../context/SettingsContext";

export default function PreviewCard() {
  const { theme, language } = useSettings();

  const message =
    language === "th"
      ? "นี่คือหน้าตัวอย่างการตั้งค่า"
      : "This is your preference preview.";

  return (
    <section style={{ padding: 16, borderRadius: 12, border: "1px solid #ccc" }}>
      <h2 style={{ marginTop: 0 }}>Preview</h2>
      <p style={{ margin: "8px 0" }}>
        <strong>Current Theme:</strong> {theme}
      </p>
      <p style={{ margin: "8px 0" }}>
        <strong>Current Language:</strong> {language}
      </p>
      <p style={{ margin: "8px 0" }}>{message}</p>
    </section>
  );
}
