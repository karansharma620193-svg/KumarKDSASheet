import { useState, useEffect } from "react";

// ─── Unified Theme Tokens ──────────────────────────────────────────────
const GREEN = "#00E5A0";
const GREEN_DIM = "rgba(0,229,160,0.10)";
const GREEN_BORDER = "rgba(0,229,160,0.22)";

const TEXT = "#e8f0f7";
const TEXT_MID = "#7a99b8";
const TEXT_DIM = "#2e4458";
const BORDER = "rgba(255,255,255,0.08)";

// Category color mapping
const CATEGORY_COLORS = {
  Basic: "#4ade80",
  Standard: "#60a5fa",
  "Non Standard": "#ff6060",
};

// ─── Badge Component ─────────────────────────────────────────────────
function Badge({ label }) {
  const color = CATEGORY_COLORS[label] || TEXT_MID;
  return (
    <span
      style={{
        fontSize: "10px",
        fontWeight: 700,
        padding: "3px 8px",
        borderRadius: "4px",
        background: `${color}15`,
        color: color,
        border: `1px solid ${color}30`,
        letterSpacing: "0.5px",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      {label}
    </span>
  );
}

// ─── Resource Link Component ──────────────────────────────────────────
function ResourceLink({ href, children }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        color: hovered ? GREEN : "rgba(0,229,160,0.7)",
        textDecoration: "none",
        fontSize: "11px",
        fontWeight: 600,
        display: "inline-flex",
        alignItems: "center",
        gap: "4px",
        padding: "4px 10px",
        borderRadius: "4px",
        background: hovered ? GREEN_DIM : "rgba(0,229,160,0.05)",
        border: `1px solid ${hovered ? GREEN_BORDER : "rgba(0,229,160,0.10)"}`,
        transition: "all 0.15s",
        margin: "2px",
      }}
    >
      {children}
    </a>
  );
}

// ─── Main Component with API Integration ──────────────────────────────
export default function DSAStudyPlanner() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://lldwebsite.onrender.com/api/course/all")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        console.log("API Data:", data);
        // Group sessions by course
        const groupedSessions = [];
        if (data?.courses) {
          // Custom order: Hashing first, then maintain original order for others
          const coursesCopy = [...data.courses];

          // Find Hashing course index
          const hashingIndex = coursesCopy.findIndex(
            (course) => course.title === "Hashing",
          );

          // If Hashing exists, move it to the front
          if (hashingIndex !== -1) {
            const hashingCourse = coursesCopy.splice(hashingIndex, 1)[0];
            coursesCopy.unshift(hashingCourse);
          }

          // Process courses in the new order
          coursesCopy.forEach((course) => {
            if (course.sessions && course.sessions.length > 0) {
              // Sort sessions within the course by serialNumber
              const sortedSessions = [...course.sessions].sort((a, b) => {
                if (a.serialNumber === null && b.serialNumber === null)
                  return 0;
                if (a.serialNumber === null) return -1;
                if (b.serialNumber === null) return 1;
                return a.serialNumber - b.serialNumber;
              });

              groupedSessions.push({
                courseTitle: course.title,
                sessions: sortedSessions,
              });
            }
          });
        }
        setSessions(groupedSessions);
        setLoading(false);
      })
      .catch((err) => {
        console.error("API fetch error:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: `radial-gradient(ellipse 80% 50% at 50% -10%, rgba(0,180,140,0.12) 0%, transparent 60%),
                     linear-gradient(180deg, #070d12 0%, #060b10 50%, #050a0f 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'DM Sans', sans-serif",
          color: TEXT,
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: "48px",
              marginBottom: "16px",
              animation: "pulse 1.5s ease-in-out infinite",
            }}
          >
            📚
          </div>
          <div style={{ fontSize: "16px", fontWeight: 500 }}>
            Loading sessions...
          </div>
        </div>
        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.6; transform: scale(0.98); }
          }
        `}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: `radial-gradient(ellipse 80% 50% at 50% -10%, rgba(0,180,140,0.12) 0%, transparent 60%),
                     linear-gradient(180deg, #070d12 0%, #060b10 50%, #050a0f 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        <div
          style={{
            textAlign: "center",
            padding: "40px",
            background: "rgba(255,255,255,0.03)",
            borderRadius: "16px",
            border: `1px solid ${BORDER}`,
          }}
        >
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>⚠️</div>
          <div style={{ fontSize: "18px", fontWeight: 600, color: "#ff6060" }}>
            Failed to load sessions
          </div>
          <div style={{ fontSize: "13px", color: TEXT_MID, marginTop: "8px" }}>
            {error}
          </div>
          <button
            onClick={() => window.location.reload()}
            style={{
              marginTop: "20px",
              padding: "8px 20px",
              background: `${GREEN}15`,
              border: `1px solid ${GREEN}30`,
              borderRadius: "8px",
              color: GREEN,
              cursor: "pointer",
            }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (sessions.length === 0) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: `radial-gradient(ellipse 80% 50% at 50% -10%, rgba(0,180,140,0.12) 0%, transparent 60%),
                     linear-gradient(180deg, #070d12 0%, #060b10 50%, #050a0f 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            textAlign: "center",
            padding: "40px",
            background: "rgba(255,255,255,0.03)",
            borderRadius: "16px",
            border: `1px solid ${BORDER}`,
          }}
        >
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>📖</div>
          <div style={{ fontSize: "18px", fontWeight: 600, color: TEXT }}>
            No sessions available
          </div>
        </div>
      </div>
    );
  }

  // Helper function to get gradient style for course titles
  const getGradientStyle = () => ({
    background: `linear-gradient(135deg, ${GREEN}, #4ade80)`,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: `radial-gradient(ellipse 80% 50% at 50% -10%, rgba(0,180,140,0.12) 0%, transparent 60%),
                   radial-gradient(ellipse 60% 40% at 80% 20%, rgba(0,120,160,0.08) 0%, transparent 50%),
                   linear-gradient(180deg, #070d12 0%, #060b10 50%, #050a0f 100%)`,
        fontFamily: "'DM Sans', -apple-system, sans-serif",
        color: TEXT,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.014) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.014) 1px,transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <div
        style={{
          position: "fixed",
          top: "-160px",
          right: "-80px",
          width: "600px",
          height: "600px",
          background: `radial-gradient(circle, ${GREEN}0e 0%, transparent 65%)`,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "40px 24px 80px",
        }}
      >
        {/* <div style={{ marginBottom: "40px" }}>
          <h1
            style={{
              fontSize: "clamp(24px, 5vw, 32px)",
              fontWeight: 800,
              background: `linear-gradient(135deg, ${GREEN}, #4ade80)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              marginBottom: "8px",
              letterSpacing: "-0.5px",
            }}
          > */}
        {/* DSA Study Planner - Complete Course Structure */}
        {/* </h1>
          <p
            style={{
              fontSize: "13px",
              color: TEXT_MID,
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {sessions.reduce(
              (total, course) => total + course.sessions.length,
              0,
            )}{" "}
            questions across {sessions.length} topics
          </p>
        </div> */}
        {/* Direct Table - No Course Card Wrapper */}
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "13px",
              borderRadius: "12px",
              overflow: "hidden",
            }}
          >
            <thead>
              <tr>
                <th
                  style={{
                    padding: "12px 16px",
                    textAlign: "center",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    color: "#F0FE01",
                    background: "rgba(0,0,0,0.4)",
                    borderBottom: `1px solid ${BORDER}`,
                    width: "60px",
                  }}
                >
                  Sl. No
                </th>
                <th
                  style={{
                    padding: "12px 16px",
                    textAlign: "left",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    color: "#F0FE01",
                    background: "rgba(0,0,0,0.4)",
                    borderBottom: `1px solid ${BORDER}`,
                  }}
                >
                  Question Name
                </th>
                <th
                  style={{
                    padding: "12px 16px",
                    textAlign: "left",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    color: "#F0FE01",
                    background: "rgba(0,0,0,0.4)",
                    borderBottom: `1px solid ${BORDER}`,
                    width: "100px",
                  }}
                >
                  Category
                </th>
                <th
                  style={{
                    padding: "12px 16px",
                    textAlign: "center",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    color: "#F0FE01",
                    background: "rgba(0,0,0,0.4)",
                    borderBottom: `1px solid ${BORDER}`,
                    width: "90px",
                  }}
                >
                  Question Link
                </th>
                <th
                  style={{
                    padding: "12px 16px",
                    textAlign: "left",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    color: "#F0FE01",
                    background: "rgba(0,0,0,0.4)",
                    borderBottom: `1px solid ${BORDER}`,
                  }}
                >
                  Video Course
                </th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((courseGroup, groupIdx) => (
                <>
                  {/* Course Title Header Row */}
                  <tr key={`course-${groupIdx}`}>
                    <td
                      colSpan="5"
                      style={{
                        padding: "20px 16px 12px 16px",
                        background: "rgba(0,0,0,0.3)",
                        borderBottom: `2px solid ${GREEN_BORDER}`,
                        borderTop:
                          groupIdx > 0 ? `2px solid ${BORDER}` : "none",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "clamp(24px, 5vw, 32px)",
                            fontWeight: 800,
                            background: `linear-gradient(135deg, ${GREEN}, #4ade80)`,
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                            marginBottom: "8px",
                            letterSpacing: "-0.5px",
                          }}
                        >
                          {groupIdx === 0 &&
                          courseGroup.courseTitle === "Hashing"
                            ? "🎯 "
                            : "📚 "}
                          {courseGroup.courseTitle}
                        </span>
                        <span
                          style={{
                            fontSize: "11px",
                            color: TEXT_MID,
                            fontFamily: "'JetBrains Mono', monospace",
                            background: "rgba(255,255,255,0.05)",
                            padding: "2px 8px",
                            borderRadius: "12px",
                          }}
                        >
                          {courseGroup.sessions.length} sessions
                        </span>
                      </div>
                    </td>
                  </tr>

                  {/* Session Rows */}
                  {courseGroup.sessions.map((session, idx) => (
                    <tr
                      key={session._id || idx}
                      style={{
                        background:
                          idx % 2 === 0
                            ? "transparent"
                            : "rgba(255,255,255,0.01)",
                        borderBottom: "1px solid rgba(255,255,255,0.04)",
                      }}
                    >
                      <td
                        style={{
                          padding: "12px 16px",
                          color: TEXT,
                          fontWeight: 500,
                          fontSize: "13px",
                          textAlign: "center",
                          fontFamily: "'JetBrains Mono', monospace",
                        }}
                      >
                        {session.serialNumber}
                      </td>
                      <td
                        style={{
                          padding: "12px 16px",
                          color: TEXT,
                          fontSize: "15px",
                          fontWeight: 500,
                        }}
                      >
                        {session.title}
                      </td>
                      <td style={{ padding: "12px 16px" }}>
                        <Badge label={session.category} />
                      </td>
                      <td style={{ padding: "12px 16px", textAlign: "center" }}>
                        {session.questionLink && (
                          <ResourceLink href={session.questionLink}>
                            🔗 Question
                          </ResourceLink>
                        )}
                      </td>
                      <td style={{ padding: "12px 16px" }}>
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "4px",
                          }}
                        >
                          {session.resources && session.resources.length > 0 ? (
                            session.resources.map((resource, ridx) => (
                              <ResourceLink key={ridx} href={resource.url}>
                                {resource.label}
                              </ResourceLink>
                            ))
                          ) : (
                            <span style={{ color: TEXT_DIM, fontSize: "11px" }}>
                              —
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </>
              ))}
            </tbody>
          </table>
        </div>
        <div
          style={{
            marginTop: "48px",
            paddingTop: "20px",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            textAlign: "center",
            fontSize: "11px",
            color: TEXT_DIM,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          All questions from KumarK DSA Sheet
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap');
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        ::-webkit-scrollbar {
          width: 5px;
          height: 5px;
        }
        ::-webkit-scrollbar-track {
          background: rgba(0,0,0,0.3);
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(0,229,160,0.3);
          border-radius: 2px;
        }
        ::selection {
          background: rgba(0,229,160,0.2);
          color: #fff;
        }
        button {
          font-family: inherit;
        }
      `}</style>
    </div>
  );
}
