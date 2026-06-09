import COLORS from "../constants/colors";
import { statsData } from "../constants/data";

export default function StatsRow() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 8,
        marginBottom: 20,
      }}
    >
      {statsData.map(({ label, val, icon, sub, subColor, valColor }) => (
        <div
          key={label}
          style={{
            background: COLORS.bgCard,
            border: `1px solid ${COLORS.border}`,
            borderRadius: 10,
            padding: "16px 20px",
          }}
        >
          <div
            style={{
              color: COLORS.text,
              fontSize: 11,
              textTransform: "uppercase",
              letterSpacing: 0.8,
              marginBottom: 6,
            }}
          >
            {label}
          </div>
          <div
            style={{
              color: valColor || COLORS.text,
              fontSize: 28,
              fontWeight: 600,
              lineHeight: 1,
            }}
          >
            {val}
          </div>
          <div
            style={{
              color: subColor,
              fontSize: 11,
              marginTop: 6,
              paddingTop: 24,
            }}
          >
            <span>{icon}</span>
            <span>{sub}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
