import COLORS from "../constants/colors";
import { barData } from "../constants/data";

const benchmarks = [
  { pct: 50, label: "Avg" },
  { pct: 75, label: "Target" },
];

export default function BarChart() {
  const maxVal = Math.max(...barData);
  return (
    <div
      style={{
        background: COLORS.bgCard,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 10,
        padding: "32px 24px",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 30,
        }}
      >
        <span
          style={{
            fontWeight: 600,
            fontSize: 24,
            color: COLORS.text,
            lineHeight: "32px",
          }}
        >
          Registry Activity
        </span>
        <span
          style={{
            background: COLORS.textDim,
            color: COLORS.textMuted,
            fontSize: 11,
            padding: "4px 12px",
            borderRadius: 8,
            border: `1px solid ${COLORS.border}`,
          }}
        >
          Last 30 Days
        </span>
      </div>

      <div style={{ position: "relative", height: 250 }}>
        {benchmarks.map(({ pct, label }) => (
          <div
            key={label}
            style={{
              position: "absolute",
              bottom: `${pct}%`,
              left: 0,
              right: 0,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <div
              style={{
                flex: 1,
                height: 1,
                borderTop: `1px dashed ${COLORS.textMuted}`,
                opacity: 0.6,
              }}
            />
            <span
              style={{
                fontSize: 9,
                color: COLORS.textMuted,
                flexShrink: 0,
              }}
            >
              {label}
            </span>
          </div>
        ))}

        {/* Bars */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: 4,
            height: "100%",
          }}
        >
          {barData.map((h, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: `${(h / maxVal) * 100}%`,
                background: "#2d3748",
                borderRadius: 3,
                transition: "background 0.2s",
                cursor: "pointer",
              }}
            />
          ))}
        </div>
      </div>

      {/* Labels */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: 8,
        }}
      >
        {["Moon Start", "Full Moon", "Moon End"].map((l) => (
          <span
            key={l}
            style={{
              color: COLORS.textDim,
              fontSize: 12,
              fontWeight: 500,
              lineHeight: "16px",
            }}
          >
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}
