import { useState, useEffect, useRef } from "react";
import COLORS from "../constants/colors";
import ElixirTag from "./ElixirTag";
import { CiSearch } from "react-icons/ci";
import { IoFilter } from "react-icons/io5";

const PAGE_SIZE = 5;

function formatName(value) {
  if (!value || value.trim() === "") return "—";
  return value;
}

export default function WizardTable({ onViewWizard }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [wizards, setWizards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const debounceTimer = useRef(null);

  // Debounce search input — 400ms
  useEffect(() => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 400);
    return () => clearTimeout(debounceTimer.current);
  }, [searchTerm]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchWizards() {
      setLoading(true);
      setError(null);
      try {
        if (debouncedSearch.trim()) {
          const [firstRes, lastRes] = await Promise.all([
            fetch(
              `https://wizard-world-api.herokuapp.com/Wizards?FirstName=${encodeURIComponent(debouncedSearch.trim())}`,
              { signal: controller.signal },
            ),
            fetch(
              `https://wizard-world-api.herokuapp.com/Wizards?LastName=${encodeURIComponent(debouncedSearch.trim())}`,
              { signal: controller.signal },
            ),
          ]);
          const [firstData, lastData] = await Promise.all([
            firstRes.json(),
            lastRes.json(),
          ]);
          // Merge and deduplicate by id
          const merged = [...firstData, ...lastData];
          const seen = new Set();
          const deduped = merged.filter((w) => {
            if (seen.has(w.id)) return false;
            seen.add(w.id);
            return true;
          });
          setWizards(deduped);
        } else {
          const res = await fetch(
            "https://wizard-world-api.herokuapp.com/Wizards",
            { signal: controller.signal },
          );
          const data = await res.json();
          setWizards(data);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Failed to load wizards. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchWizards();
    return () => controller.abort();
  }, [debouncedSearch]);

  // Pagination calculations
  const totalPages = Math.max(1, Math.ceil(wizards.length / PAGE_SIZE));
  const pageStart = (currentPage - 1) * PAGE_SIZE;
  const pageEnd = pageStart + PAGE_SIZE;
  const pageWizards = wizards.slice(pageStart, pageEnd);

  function getPageNumbers() {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, start + maxVisible - 1);
    if (end - start < maxVisible - 1) start = Math.max(1, end - maxVisible + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  }

  return (
    <div
      style={{
        background: COLORS.bgCard,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 10,
        padding: 20,
      }}
    >
      {/* Table Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <span style={{ fontWeight: 600, fontSize: 24, color: COLORS.text }}>
          Master Wizard Registry
        </span>

        {/* Search Bar */}
        <div
          style={{
            background: COLORS.search,
            border: `1px solid ${COLORS.border}`,
            borderRadius: 12,
            display: "flex",
            alignItems: "center",
            width: 400,
            overflow: "hidden",
          }}
        >
          {/* Search Icon */}
          <div
            style={{
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              borderRight: `1px solid ${COLORS.border}`,
            }}
          >
            <CiSearch style={{ color: COLORS.textMuted, fontSize: 16 }} />
          </div>

          {/* Search Input */}
          <input
            placeholder="Search wizards..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              color: COLORS.text,
              fontSize: 14,
              padding: "12px 16px",
            }}
          />

          {/* Filter Button */}
          <button
            style={{
              background: "transparent",
              border: "none",
              borderLeft: `1px solid ${COLORS.border}`,
              color: COLORS.textMuted,
              padding: "12px 16px",
              cursor: "pointer",
              fontSize: 13,
              display: "flex",
              alignItems: "center",
              gap: 8,
              transition: "color 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = COLORS.text)}
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = COLORS.textMuted)
            }
          >
            <IoFilter style={{ fontSize: 13 }} />
            Filter
          </button>
        </div>
      </div>

      {/* Table */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
            {["First Name", "Last Name", "Associated Elixirs", "Actions"].map(
              (h) => (
                <th
                  key={h}
                  style={{
                    color: COLORS.textMuted,
                    fontSize: 11,
                    textTransform: "uppercase",
                    letterSpacing: 0.8,
                    padding: "8px 12px",
                    textAlign: "left",
                    fontWeight: 500,
                  }}
                >
                  {h}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td
                colSpan={5}
                style={{
                  padding: "40px 12px",
                  textAlign: "center",
                  color: COLORS.textMuted,
                  fontSize: 13,
                }}
              >
                <span style={{ opacity: 0.7 }}>
                  ✦ Searching the Ministry of Magic…
                </span>
              </td>
            </tr>
          ) : error ? (
            <tr>
              <td
                colSpan={5}
                style={{
                  padding: "40px 12px",
                  textAlign: "center",
                  color: "#FFB4AB",
                  fontSize: 13,
                }}
              >
                {error}
              </td>
            </tr>
          ) : pageWizards.length === 0 ? (
            <tr>
              <td
                colSpan={5}
                style={{
                  padding: "40px 12px",
                  textAlign: "center",
                  color: COLORS.textMuted,
                  fontSize: 13,
                  fontStyle: "italic",
                }}
              >
                No wizards found for "{debouncedSearch}"
              </td>
            </tr>
          ) : (
            pageWizards.map((w, i) => (
              <tr
                key={w.id}
                style={{
                  borderBottom:
                    i < pageWizards.length - 1
                      ? `1px solid ${COLORS.border}`
                      : "none",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#1c2128")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                <td
                  style={{
                    padding: "12px 12px",
                    fontSize: 13,
                    color: w.firstName ? COLORS.text : COLORS.textMuted,
                    fontStyle: w.firstName ? "normal" : "italic",
                  }}
                >
                  {formatName(w.firstName)}
                </td>
                <td
                  style={{
                    padding: "12px 12px",
                    fontSize: 13,
                    fontWeight: 600,
                    color: w.lastName ? COLORS.text : COLORS.textMuted,
                    fontStyle: w.lastName ? "normal" : "italic",
                  }}
                >
                  {formatName(w.lastName)}
                </td>

                <td style={{ padding: "12px 12px" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {w.elixirs.length === 0 ? (
                      <span
                        style={{
                          color: COLORS.textDim,
                          fontSize: 12,
                          fontStyle: "italic",
                        }}
                      >
                        None registered
                      </span>
                    ) : (
                      w.elixirs
                        .slice(0, 3)
                        .map((e) => <ElixirTag key={e.id} name={e.name} />)
                    )}
                    {w.elixirs.length > 3 && (
                      <span
                        style={{
                          background: "#A078FF22",
                          border: `1px solid #A078FF44`,
                          color: COLORS.purple,
                          borderRadius: 20,
                          padding: "2px 10px",
                          fontSize: 11,
                          fontWeight: 500,
                        }}
                      >
                        +{w.elixirs.length - 3} more
                      </span>
                    )}
                  </div>
                </td>
                <td style={{ padding: "12px 12px" }}>
                  <button
                    onClick={() => onViewWizard(w)}
                    style={{
                      background: "transparent",
                      border: "none",
                      color: COLORS.textMuted,
                      cursor: "pointer",
                      fontSize: 16,
                      padding: "2px 8px",
                      borderRadius: 4,
                      transition: "color 0.15s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = COLORS.gold)
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = COLORS.textMuted)
                    }
                    title="View profile"
                  >
                    👁
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <div
        style={{
          borderTop: `1px solid ${COLORS.border}`,
          marginTop: 16,
          paddingTop: 14,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ color: COLORS.textMuted, fontSize: 12 }}>
          {loading
            ? "Loading…"
            : wizards.length === 0
              ? "No records found"
              : `Showing ${pageStart + 1}–${Math.min(pageEnd, wizards.length)} of ${wizards.length.toLocaleString()} Records`}
        </span>
        <div style={{ display: "flex", gap: 4 }}>
          {/* Previous */}
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1 || loading}
            style={{
              width: 28,
              height: 28,
              background: "#1c2128",
              border: `1px solid ${COLORS.border}`,
              color: currentPage === 1 ? COLORS.textDim : COLORS.text,
              borderRadius: 6,
              cursor: currentPage === 1 ? "not-allowed" : "pointer",
              fontSize: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ‹
          </button>

          {/* Page numbers */}
          {getPageNumbers().map((p) => (
            <button
              key={p}
              onClick={() => setCurrentPage(p)}
              disabled={loading}
              style={{
                width: 28,
                height: 28,
                background: p === currentPage ? COLORS.purple : "#1c2128",
                border: `1px solid ${p === currentPage ? COLORS.purple : COLORS.border}`,
                color: COLORS.textDim,
                borderRadius: 6,
                cursor: "pointer",
                fontSize: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {p}
            </button>
          ))}

          {/* Next */}
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages || loading}
            style={{
              width: 28,
              height: 28,
              background: "#1c2128",
              border: `1px solid ${COLORS.border}`,
              color: currentPage === totalPages ? COLORS.textDim : COLORS.text,
              borderRadius: 6,
              cursor: currentPage === totalPages ? "not-allowed" : "pointer",
              fontSize: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}
