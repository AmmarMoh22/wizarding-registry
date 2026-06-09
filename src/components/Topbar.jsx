import COLORS from "../constants/colors";
import { MdOutlineSettings } from "react-icons/md";
import { IoIosNotificationsOutline } from "react-icons/io";
import { CiSearch } from "react-icons/ci";
import { GiWizardFace } from "react-icons/gi";

export default function Topbar() {
  return (
    <div
      style={{
        height: 48,
        borderBottom: `1px solid ${COLORS.border}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 40px",
        background: COLORS.bgCard,
        flexShrink: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span
          style={{
            color: COLORS.gold,
            fontWeight: 700,
            fontSize: 24,
            marginRight: 80,
            lineHeight: "32px",
          }}
        >
          Wizarding Registry
        </span>
        <div
          style={{
            background: COLORS.bgCard,
            border: `1px solid ${COLORS.border}`,
            borderRadius: 50,
            padding: "4px 12px",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span style={{ color: COLORS.textMuted, fontSize: 13 }}>
            <CiSearch />
          </span>
          <input
            placeholder="Scrying records..."
            style={{
              background: "transparent",
              border: "none",
              outline: "none",
              color: COLORS.text,
              fontSize: 12,
              width: 140,
            }}
          />
        </div>
      </div>

      {/* RIGHT GROUP: Icons + Avatar */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ color: COLORS.textMuted, cursor: "pointer" }}>
          <IoIosNotificationsOutline />
        </span>
        <span style={{ color: COLORS.textMuted, cursor: "pointer" }}>
          <MdOutlineSettings />
        </span>

        {/*Avatar Photo */}
        <span style={{ color: COLORS.textMuted, cursor: "pointer" }}>
          <GiWizardFace />
        </span>
      </div>
    </div>
  );
}
