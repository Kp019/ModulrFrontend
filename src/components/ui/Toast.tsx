import Icon from "./Icon";

interface ToastProps {
  message: string | null;
  type?: "success" | "error";
}

export default function Toast({ message, type = "success" }: ToastProps) {
  if (!message) return null;
  const borderColor = type === "error" ? "var(--danger)" : "var(--accent)";
  const color = type === "error" ? "var(--danger)" : "var(--accent)";
  return (
    <div
      style={{
        position: "fixed",
        top: 16,
        right: 16,
        zIndex: 300,
        background: "var(--surface)",
        border: `1px solid ${borderColor}`,
        borderRadius: "var(--radius)",
        padding: "12px 16px",
        fontSize: 12,
        color,
        display: "flex",
        alignItems: "center",
        gap: 8,
        animation: "slideIn 0.2s ease",
      }}
    >
      <Icon name={type === "error" ? "x" : "check"} />
      {message}
    </div>
  );
}
