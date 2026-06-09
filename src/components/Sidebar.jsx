import COLORS from "../constants/colors";
import { MdOutlineDashboard } from "react-icons/md";
import { LuUsers } from "react-icons/lu";
import { IoFlaskOutline } from "react-icons/io5";
import { BiSolidBookOpen } from "react-icons/bi";
import { MdOutlineSettings } from "react-icons/md";
import { IoIosHelpCircleOutline } from "react-icons/io";

const navItems = [
  { icon: <MdOutlineDashboard />, label: "Dashboard" },
  { icon: <LuUsers />, label: "Wizards" },
  { icon: <IoFlaskOutline />, label: "Elixirs" },
  { icon: <BiSolidBookOpen />, label: "Archives" },
];

const extraBtns = [
  {
    icon: <MdOutlineSettings />,
    item: "   Settings",
  },
  {
    icon: <IoIosHelpCircleOutline />,
    item: "   Support",
  },
];

export default function Sidebar({ activeNav, onNavChange }) {
  return (
    <div
      style={{
        width: 200,
        background: COLORS.bgSidebar,
        borderRight: `1px solid ${COLORS.border}`,
        display: "flex",
        flexDirection: "column",
        padding: "12px 0",
        flexShrink: 0,
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          flexDirection: "column",
          paddingBottom: "80px",
          paddingRight: "24px",
          paddingLeft: "24px",
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 8,
            background: COLORS.bgSidebar,
            border: `1px solid ${COLORS.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
            flexShrink: 0,
          }}
        >
          ✨
        </div>
        <div>
          <div
            style={{
              color: COLORS.gold,
              fontWeight: 700,
              fontSize: 13,
              lineHeight: 1.2,
              textAlign: "center",
            }}
          >
            Registry
          </div>
          <div style={{ color: COLORS.textDim, fontSize: 9, lineHeight: 1.3 }}>
            Ministry of Alchemical Records
          </div>
        </div>
      </div>

      {/* Nav items */}
      <div style={{ flex: 1, padding: "0 16px" }}>
        {navItems.map(({ icon, label }) => (
          <div
            key={label}
            onClick={() => onNavChange(label)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "12px 24px",
              borderRadius: 6,
              borderWidth: "2px",
              cursor: "pointer",
              marginBottom: 2,
              background: activeNav === label ? COLORS.bgActive : "transparent",
              borderColor: activeNav === label ? COLORS.gold : "transparent",
              color: activeNav === label ? COLORS.gold : COLORS.textMuted,
              fontSize: 13,
              transition: "background 0.15s",
            }}
          >
            <span style={{ fontSize: 15, paddingTop: 4 }}>{icon}</span>
            {label}
          </div>
        ))}
      </div>

      {/* New Elixir button */}
      <div style={{ padding: "24px", paddingBottom: "0px" }}>
        <button
          style={{
            width: "100%",
            background: `${COLORS.purple}`,
            border: `1px solid ${COLORS.border}`,
            color: "#3C0091",
            borderRadius: 12,
            padding: "7px 0",
            cursor: "pointer",
            fontSize: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
          }}
        >
          <span style={{ fontSize: 16, lineHeight: 1 }}>+</span> New Elixir
        </button>
      </div>

      {/* Bottom links */}
      <div
        style={{
          padding: "4px 8px 0",
          marginTop: 8,
        }}
      >
        {extraBtns.map(({ icon, item }) => (
          <div
            key={item}
            style={{
              padding: "12px 24px",
              color: COLORS.text,
              fontSize: 14,
              cursor: "pointer",
              borderRadius: 6,
              lineHeight: "20px",
            }}
          >
            <span style={{ fontSize: 14, paddingTop: 7 }}>{icon}</span>
            <span style={{ fontSize: 14 }}>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
