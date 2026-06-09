import { useState } from "react";
import COLORS from "./constants/colors";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import StatsRow from "./components/StatsRow";
import BarChart from "./components/BarChart";
import DonutChart from "./components/DonutChart";
import WizardTable from "./components/WizardTable";
import MemberProfileModal from "./components/MemberProfileModal";

export default function App() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [selectedWizard, setSelectedWizard] = useState(null);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        background: COLORS.bgCard,
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        color: COLORS.text,
        overflow: "hidden",
      }}
    >
      <Topbar />

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <Sidebar activeNav={activeNav} onNavChange={setActiveNav} />

        {/* Main content area */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              flex: 1,
              overflow: "auto",
              padding: 24,
            }}
          >
            {/* Page title */}
            <div style={{ marginBottom: 24 }}>
              <h1
                style={{
                  fontSize: 24,
                  fontWeight: 700,
                  color: COLORS.text,
                  margin: 0,
                }}
              >
                Wizarding Registry Dashboard
              </h1>
              <p
                style={{
                  color: COLORS.textMuted,
                  fontSize: 13,
                  marginTop: 4,
                  marginBottom: 0,
                }}
              >
                Overseeing the mystical equilibrium across all magical realms.
              </p>
            </div>

            <StatsRow />

            {/* Charts */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "2fr 1fr",
                gap: 16,
                marginBottom: 20,
              }}
            >
              <BarChart />
              <DonutChart />
            </div>

            <WizardTable onViewWizard={setSelectedWizard} />
          </div>
        </div>
      </div>

      {selectedWizard && (
        <MemberProfileModal
          wizard={selectedWizard}
          onClose={() => setSelectedWizard(null)}
        />
      )}
    </div>
  );
}
