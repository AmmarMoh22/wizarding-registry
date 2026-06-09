import { elixirColors } from "../constants/data";

export default function ElixirTag({ name }) {
  const style = elixirColors[name] || {
    bg: "#1a1a2e",
    text: "#a78bfa",
    border: "#6d28d9",
  };
  const short = name.length > 28 ? name.slice(0, 26) + "…" : name;

  return (
    <span
      style={{
        background: style.bg,
        color: style.text,
        border: `1px solid ${style.border}`,
        borderRadius: 4,
        padding: "2px 8px",
        fontSize: 11,
        whiteSpace: "nowrap",
      }}
    >
      {short}
    </span>
  );
}
