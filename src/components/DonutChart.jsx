import COLORS from "../constants/colors";
import { donutData } from "../constants/data";

export default function DonutChart() {
  const size = 200;
  const cx = 100,
    cy = 100,
    r = 70,
    sw = 15;
  const circ = 2 * Math.PI * r;
  let offset = 0;

  const slices = donutData.map((d) => {
    const dash = (d.pct / 100) * circ;
    const gap = circ - dash;
    const el = (
      <circle
        key={d.label}
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={d.color}
        strokeWidth={sw}
        strokeDasharray={`${dash} ${gap}`}
        strokeDashoffset={-offset}
        style={{ transform: "rotate(-90deg)", transformOrigin: "100px 100px" }}
      />
    );
    offset += dash;
    return el;
  });

  return (
    <div
      style={{
        background: COLORS.bgCard,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 10,
        padding: "20px 30px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontWeight: 600,
          fontSize: 24,
          lineHeight: "32px",
          color: COLORS.text,
          marginBottom: 6,
        }}
      >
        Wizards by Specialty
      </div>

      <div style={{ position: "relative", marginBottom: 32 }}>
        <svg viewBox={`0 0 ${size} ${size}`} width={240} height={240}>
          {slices}
          <text
            x={100}
            y={100}
            textAnchor="middle"
            fill={COLORS.text}
            fontSize={28}
            fontWeight="600"
          >
            1.2k
          </text>
          <text
            x={100}
            y={120}
            textAnchor="middle"
            fill={COLORS.textMuted}
            fontSize={12}
          >
            Total
          </text>
        </svg>
      </div>

      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {donutData.map((d) => (
          <div
            key={d.label}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: d.color,
                  flexShrink: 0,
                }}
              />
              <span
                style={{ color: COLORS.text, fontSize: 14, fontWeight: 500 }}
              >
                {d.label}
              </span>
            </div>
            <span
              style={{ color: COLORS.textMuted, fontSize: 14, fontWeight: 500 }}
            >
              {d.pct}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
