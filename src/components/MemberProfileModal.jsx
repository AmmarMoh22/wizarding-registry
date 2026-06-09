import COLORS from "../constants/colors";
import { GiWizardFace } from "react-icons/gi";
import { IoFlaskOutline } from "react-icons/io5";
import { MdModeEdit } from "react-icons/md";
import { FaSyringe } from "react-icons/fa";

function formatName(value) {
  if (!value || value.trim() === "") return "—";
  return value;
}

function shortId(id) {
  if (!id) return "—";
  return "WR-" + id.replace(/-/g, "").slice(0, 8).toUpperCase();
}

export default function MemberProfileModal({ wizard, onClose }) {
  const firstName = formatName(wizard.firstName);
  const lastName = formatName(wizard.lastName);
  const displayName =
    lastName !== "—" ? lastName : firstName !== "—" ? firstName : "Unknown";

  const badges =
    wizard.elixirs?.length > 0
      ? ["Registered Alchemist"]
      : ["Registered Wizard"];
  if (wizard.elixirs?.length >= 3) badges.push("High Council");

  const profileFields = [
    { label: "First Name", val: firstName },
    { label: "Last Name", val: lastName },
    { label: "Registry Status", val: "Active", isStatus: true },
    {
      label: "Elixir Count",
      val: `${wizard.elixirs?.length ?? 0} formula${wizard.elixirs?.length !== 1 ? "s" : ""}`,
    },
  ];

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1,
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          background: "#0D1C2D",
          border: `1px solid #1e2736`,
          borderRadius: 16,
          width: 620,
          maxWidth: "95vw",
          padding: 28,
          boxShadow: "0 25px 60px rgba(0,0,0,0.7)",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 20,
          }}
        >
          <div>
            <div
              style={{
                color: COLORS.textMuted,
                fontSize: 10,
                textTransform: "uppercase",
                letterSpacing: 1.4,
                marginBottom: 4,
              }}
            >
              Member Profile
            </div>
            <div style={{ color: COLORS.text, fontSize: 26, fontWeight: 700 }}>
              {displayName}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div
              style={{
                color: COLORS.textMuted,
                fontSize: 10,
                textTransform: "uppercase",
                letterSpacing: 1,
                marginBottom: 4,
              }}
            >
              Registry ID
            </div>
            <div style={{ color: COLORS.gold, fontSize: 16, fontWeight: 700 }}>
              {shortId(wizard.id)}
            </div>
          </div>
        </div>

        {/* Body */}
        <div style={{ display: "flex", gap: 20, marginBottom: 24 }}>
          {/* Left: avatar + badges */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 130,
                height: 130,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle at 38% 30%, #3d2a10, #1c1208)",
                border: "3px solid #6b4f1a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 62,
              }}
            >
              <GiWizardFace />
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "row",
                gap: 7,
                alignItems: "center",
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              {badges.map((badge) => (
                <span
                  key={badge}
                  style={{
                    background:
                      badge === "High Council"
                        ? COLORS.bgActive
                        : COLORS.bgCard,
                    border: `1px solid ${badge === "High Council" ? "#c9933a" : "#7c6faa"}`,
                    color: badge === "High Council" ? "#e8a84a" : "#b8aee0",
                    fontSize: 11,
                    padding: "4px 16px",
                    borderRadius: 20,
                    fontWeight: 500,
                  }}
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Right: fields + elixirs */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            {/* Fields card */}
            <div
              style={{
                background: COLORS.bgCard,
                border: `1px solid #1e2736`,
                borderRadius: 12,
                padding: "18px 20px",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "20px 24px",
                }}
              >
                {profileFields.map(({ label, val, isStatus }) => (
                  <div key={label}>
                    <div
                      style={{
                        color: COLORS.textMuted,
                        fontSize: 11,
                        marginBottom: 5,
                      }}
                    >
                      {label}
                    </div>
                    <div
                      style={{
                        color: isStatus ? "#4ade80" : COLORS.text,
                        fontSize: 13,
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      {isStatus && (
                        <span
                          style={{
                            width: 7,
                            height: 7,
                            borderRadius: "50%",
                            background: "#4ade80",
                            display: "inline-block",
                            boxShadow: "0 0 6px rgba(74,222,128,0.7)",
                            flexShrink: 0,
                          }}
                        />
                      )}
                      {val}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Associated Elixirs */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 12,
                }}
              >
                <span style={{ fontSize: 15 }}>
                  <IoFlaskOutline />
                </span>
                <span
                  style={{ color: COLORS.text, fontSize: 13, fontWeight: 600 }}
                >
                  Associated Elixirs
                </span>
              </div>

              {wizard.elixirs?.length === 0 ? (
                <div
                  style={{
                    color: COLORS.textMuted,
                    fontSize: 13,
                    fontStyle: "italic",
                    padding: "12px 0",
                  }}
                >
                  No elixirs registered for this wizard.
                </div>
              ) : (
                wizard.elixirs?.map((e) => (
                  <div
                    key={e.id}
                    style={{
                      background: "#0e141b",
                      border: `1px solid #1e2736`,
                      borderRadius: 10,
                      padding: "12px 16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 8,
                      cursor: "pointer",
                      transition: "border-color 0.15s",
                    }}
                    onMouseEnter={(ev) =>
                      (ev.currentTarget.style.borderColor = "#2d3f55")
                    }
                    onMouseLeave={(ev) =>
                      (ev.currentTarget.style.borderColor = "#1e2736")
                    }
                  >
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 12 }}
                    >
                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 8,
                          background: COLORS.bgCard,
                          border: `1px solid #2d3f55`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 17,
                          flexShrink: 0,
                        }}
                      >
                        <FaSyringe />
                      </div>
                      <div>
                        <div
                          style={{
                            color: COLORS.text,
                            fontSize: 13,
                            fontWeight: 500,
                            marginBottom: 2,
                          }}
                        >
                          {e.name}
                        </div>
                        <div style={{ color: COLORS.textMuted, fontSize: 12 }}>
                          ID: {e.id?.slice(0, 8)}…
                        </div>
                      </div>
                    </div>
                    <span
                      style={{
                        color: COLORS.textMuted,
                        fontSize: 20,
                        lineHeight: 1,
                      }}
                    >
                      ›
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: "none",
              color: COLORS.textMuted,
              borderRadius: 8,
              padding: "10px 20px",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 500,
              transition: "color 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = COLORS.text)}
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = COLORS.textMuted)
            }
          >
            Close
          </button>
          <button
            style={{
              background: COLORS.purple,
              border: "none",
              color: "#3C0091",
              borderRadius: 8,
              padding: "10px 22px",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: 7,
              boxShadow: "0 4px 14px #7c3aed59",
              transition: "opacity 0.15s, transform 0.1s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = "0.9";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = "1";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <MdModeEdit /> Edit Record
          </button>
        </div>
      </div>
    </div>
  );
}
