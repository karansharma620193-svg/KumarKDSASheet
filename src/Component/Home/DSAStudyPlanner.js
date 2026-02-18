import { useState } from "react";

// ─── Unified Theme Tokens (matching hero's teal-dark atmosphere) ──────────────
const GREEN = "#00E5A0";
const GREEN_DIM = "rgba(0,229,160,0.10)";
const GREEN_BORDER = "rgba(0,229,160,0.22)";

// Hero-matched backgrounds: deep navy-teal gradient family
const BG = "#070d12";
const SURFACE = "rgba(255,255,255,0.035)"; // glassmorphic card bg
const SURFACE_HOVER = "rgba(0,229,160,0.05)";
const BORDER = "rgba(255,255,255,0.08)";
const BORDER_ACCENT = "rgba(0,229,160,0.20)";

const TEXT = "#e8f0f7";
const TEXT_MID = "#7a99b8";
const TEXT_DIM = "#2e4458";

// ─── Shared table styles ──────────────────────────────────────────────────────
const thStyle = {
  padding: "10px 20px",
  textAlign: "left",
  fontSize: "10px",
  fontWeight: 700,
  letterSpacing: "1.5px",
  textTransform: "uppercase",
  color: TEXT_DIM,
  background: "rgba(0,0,0,0.25)",
  borderBottom: `1px solid ${BORDER}`,
};

const tdStyle = {
  padding: "14px 20px",
  borderBottom: "1px solid rgba(255,255,255,0.04)",
  verticalAlign: "top",
  color: TEXT_MID,
  lineHeight: "1.6",
};

const sessionLabelStyle = {
  fontWeight: 700,
  color: TEXT,
  fontSize: "13px",
  fontFamily: "'JetBrains Mono', monospace",
  whiteSpace: "nowrap",
};

// ─── Primitive components ─────────────────────────────────────────────────────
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
        padding: "3px 10px",
        borderRadius: "4px",
        background: hovered ? GREEN_DIM : "rgba(0,229,160,0.05)",
        border: `1px solid ${hovered ? GREEN_BORDER : "rgba(0,229,160,0.10)"}`,
        transition: "all 0.15s",
        marginBottom: "4px",
        marginRight: "4px",
      }}
    >
      {children}
    </a>
  );
}

function Badge({ label, color }) {
  return (
    <span
      style={{
        fontSize: "10px",
        fontWeight: 700,
        padding: "3px 9px",
        borderRadius: "4px",
        background: `${color}15`,
        color,
        border: `1px solid ${color}30`,
        letterSpacing: "0.8px",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      {label}
    </span>
  );
}

function ImportanceBadge({ text }) {
  return (
    <span
      style={{
        fontSize: "10px",
        fontWeight: 800,
        padding: "4px 10px",
        borderRadius: "4px",
        background: "rgba(255,60,60,0.10)",
        color: "#ff6060",
        border: "1px solid rgba(255,60,60,0.22)",
        letterSpacing: "0.8px",
        textTransform: "uppercase",
        display: "inline-flex",
        alignItems: "center",
        gap: "4px",
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      🔥 {text}
    </span>
  );
}

function TableRow({ session, content, resources, extra }) {
  const [hovered, setHovered] = useState(false);
  return (
    <tr
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "rgba(0,229,160,0.03)" : "transparent",
        transition: "background 0.15s",
      }}
    >
      <td style={{ ...tdStyle, ...sessionLabelStyle }}>{session}</td>
      <td style={tdStyle}>{content}</td>
      <td style={tdStyle}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
          {resources}
        </div>
      </td>
      {extra !== undefined && <td style={tdStyle}>{extra}</td>}
    </tr>
  );
}

// ─── Section tables ───────────────────────────────────────────────────────────
function HashingTable() {
  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}
      >
        <thead>
          <tr>
            {["Session", "Content", "Resources"].map((h) => (
              <th key={h} style={thStyle}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <TableRow
            session="Foundation"
            content="Hashing Part 0, 1, 2"
            resources={
              <>
                <ResourceLink href="https://drive.google.com/file/d/10ZssTVcwkRdsoGlZFPHBXvVZa6OROky8/view?usp=sharing">
                  📹 Part 0
                </ResourceLink>
                <ResourceLink href="https://drive.google.com/file/d/1BEv_Ew72EPjLBV6XX6d2QvMF-hjfIkAI/view?usp=sharing">
                  📹 Part 1
                </ResourceLink>
                <ResourceLink href="https://drive.google.com/file/d/15hLKYt41unWwucyIBHNgR4IzVUKpVAsS/view?usp=sharing">
                  📹 Part 2
                </ResourceLink>
                <ResourceLink href="https://www.desiqna.in/hashing+find+frequency+of+each+number+in+the+array">
                  📖 Document
                </ResourceLink>
              </>
            }
          />
          <TableRow
            session="Sessions 0–9"
            content="Concept Building Sessions"
            resources={
              <>
                <ResourceLink href="https://drive.google.com/file/d/1QNE9TATnD9eIHnFll_ZTltVoL2_B1Zyy/view?usp=sharing">
                  📹 Session 0
                </ResourceLink>
                <ResourceLink href="https://docs.google.com/document/d/1svi0CZMqjOu7bFeXyEBZXzHQL9Ioj7NYKLlUVbbi-mA/edit?usp=sharing">
                  📹 Doc
                </ResourceLink>
                <ResourceLink href="https://drive.google.com/file/d/1os2tLrBKliAzT09iroPR-TMIH6sLG8pL/view?usp=sharing">
                  📹 Session 1
                </ResourceLink>
                <ResourceLink href="https://docs.google.com/document/d/1sBunPG4Y5wSnggKrzYQoqoDH18mIO9RNOT8i5iBiiIw/edit">
                  📖 Document
                </ResourceLink>

                <ResourceLink href="https://drive.google.com/file/d/1cT05uj3MpilzNjSlHxCN9uhBihDT-l8h/view?usp=sharing">
                  📹 Session 2
                </ResourceLink>
                <ResourceLink href="https://docs.google.com/document/d/1Lo3eJw_OClfI_RcMdTxpipbqmU6oCLALwkDx_RvhbgA/edit">
                  📖 Document
                </ResourceLink>

                <ResourceLink href="https://drive.google.com/file/d/1cT05uj3MpilzNjSlHxCN9uhBihDT-l8h/view?usp=sharing">
                  📹 Session 3
                </ResourceLink>
                <ResourceLink href="https://docs.google.com/document/d/1Lo3eJw_OClfI_RcMdTxpipbqmU6oCLALwkDx_RvhbgA/edit">
                  📖 Document
                </ResourceLink>

                <ResourceLink href="https://drive.google.com/file/d/1HGgw1Ai-UBUGiY1LY56sfyJwZseFJh7i/view?usp=sharing">
                  📹 Session 4
                </ResourceLink>
                <ResourceLink href="https://docs.google.com/document/d/1r1akupfvnfVn--rgHCPfCGZGYG5XZCN-rg1gIBSzWEw/edit?usp=sharing">
                  📖 Document
                </ResourceLink>

                <ResourceLink href="https://drive.google.com/file/d/1auLfh6Rd-LnkebI-DHnJnF7dz4W4hH_w/view?usp=sharing">
                  📹 Session 5
                </ResourceLink>
                <ResourceLink href="https://docs.google.com/document/d/1G1F6qVpFTFdS7c_ddb5cYm26q3lxBzuAxEtVWcFNIT4/edit">
                  📖 Document
                </ResourceLink>

                <ResourceLink href="https://drive.google.com/file/d/1ut5z5HKE-onUp_lViNTchIxDKWFeO5cd/view?usp=sharing">
                  📹 Session 6
                </ResourceLink>
                <ResourceLink href="https://docs.google.com/document/d/1EOchH89jMwwIPaQqN0jvdt9hMBmEa52sw1pJ8EEA_6s/edit?usp=sharing">
                  📖 Document
                </ResourceLink>

                <ResourceLink href="https://drive.google.com/file/d/1gJAUTPxdk7CezMuDwR_MLNG8h8Gc8_70/view?usp=sharing">
                  📹 Session 7
                </ResourceLink>
                <ResourceLink href="https://docs.google.com/document/d/1O1wYQQsBsQ51d1OTdPMDJ-OidvMqUpwEw3AT0LjePBk/edit?usp=sharing">
                  📖 Document
                </ResourceLink>

                <ResourceLink href="https://drive.google.com/file/d/1gJAUTPxdk7CezMuDwR_MLNG8h8Gc8_70/view?usp=sharing">
                  📹 Session 8
                </ResourceLink>
                <ResourceLink href="https://docs.google.com/document/d/1O1wYQQsBsQ51d1OTdPMDJ-OidvMqUpwEw3AT0LjePBk/edit?usp=sharing">
                  📖 Document
                </ResourceLink>

                <ResourceLink href="https://drive.google.com/file/d/1N029UPbaYD6h9ldAI3KbcgRGC56_Qqcc/view?usp=sharing">
                  📹 Session 9
                </ResourceLink>
                <ResourceLink href="https://docs.google.com/document/d/1AIVgmLNL4VqqHSSemSG387Aib20dTy-aOvJRFpPTMYY/edit?usp=sharing">
                  📖 Document
                </ResourceLink>
              </>
            }
          />
          <TableRow
            session="Session 10"
            content="Amazon OA Session"
            resources={
              <>
                <ResourceLink href="https://drive.google.com/file/d/1EzytoA4HYSyl089CXXi2iRGnGdVEOVrD/view?usp=sharing">
                  📹 Part 1
                </ResourceLink>
                <ResourceLink href="https://drive.google.com/file/d/1ycnifnkUPwNd1LK-WVShouMr8-egcUi6/view?usp=sharing">
                  📹 Part 2
                </ResourceLink>
                <ResourceLink href="https://docs.google.com/document/d/1FqaW_z9jDbabEoFFBHrgcV5Ve4YyLOfjCmttwnbHSTM/edit">
                  📋 DOC
                </ResourceLink>
              </>
            }
          />
          <TableRow
            session="Session 11"
            content="Zscaler OA"
            resources={
              <>
                <ResourceLink href="https://drive.google.com/file/d/1cf6N0YrRrP4vvtt8efeLOCrIQtCJubY6/view?usp=sharing">
                  📋 Video
                </ResourceLink>
                <ResourceLink href="https://docs.google.com/document/d/1k0mOvFj-PT6LvbUjTrw9O-u7lHAMrAUMu2vE7VLp5F0/edit?tab=t.0">
                  📋 DOC
                </ResourceLink>
              </>
            }
          />
          <TableRow
            session="Session 12"
            content="Interview Level"
            resources={
              <>
                <ResourceLink href="https://drive.google.com/file/d/1iRQbeMoClzTaIC50IUBV5RngIoPvLgse/view?usp=share_link">
                  📋 Video
                </ResourceLink>
                <ResourceLink href="https://www.geeksforgeeks.org/find-frequency-number-array/">
                  📋 Doc 1
                </ResourceLink>
                <ResourceLink href="https://leetcode.com/problems/two-sum/">
                  📋 Doc 1
                </ResourceLink>
                <ResourceLink href="https://www.spoj.com/problems/CSUMQ/">
                  📋 Doc 2
                </ResourceLink>
              </>
            }
          />
          <TableRow
            session="Session 13"
            content="Interview Level"
            resources={
              <>
                <ResourceLink href="https://drive.google.com/file/d/1u8dK-graN6n8YEjF1phAsMzxmiftTDVT/view?usp=share_link">
                  📋 Video
                </ResourceLink>
                <ResourceLink href="https://www.geeksforgeeks.org/maximum-distance-two-occurrences-element-array/">
                  📋 DOC1
                </ResourceLink>
                <ResourceLink href="https://leetcode.com/problems/first-unique-character-in-a-string/">
                  📋 DOC2
                </ResourceLink>
                <ResourceLink href="https://leetcode.com/problems/find-common-characters/">
                  📋 DOC2
                </ResourceLink>
              </>
            }
          />
          <TableRow
            session="Recap"
            content="Recap Session"
            resources={
              <ResourceLink href="https://drive.google.com/file/d/1qIJt-TEZojMSZNoqsFcnQ9FXQgMFjhu8/view?usp=sharing">
                📋 Video
              </ResourceLink>
            }
          />
          <TableRow
            session="Session 14"
            content="Interview Level"
            resources={
              <>
                <ResourceLink href="https://drive.google.com/file/d/1pAqqZy5DeYYEIUDJxFmNkmbQREEpkJaA/view?usp=share_link">
                  📋 Video
                </ResourceLink>
                <ResourceLink href="https://leetcode.com/problems/longest-consecutive-sequence/">
                  📋 DOC
                </ResourceLink>
                <ResourceLink href="https://www.geeksforgeeks.org/find-the-largest-subarray-with-0-sum/">
                  📋 DOC
                </ResourceLink>
              </>
            }
          />
          <TableRow
            session="Session 15"
            content="Interview Level"
            resources={
              <>
                <ResourceLink href="https://drive.google.com/file/d/1XzfnzJtiAeEHpQR0NQuqHDOEaBTUZm8J/view?usp=sharing">
                  📋 Video
                </ResourceLink>
                <ResourceLink href="https://leetcode.com/problems/count-number-of-pairs-with-absolute-difference-k/description/">
                  📋 DOC
                </ResourceLink>
              </>
            }
          />
          <TableRow
            session="Session 16"
            content="Interview Level"
            resources={
              <>
                <ResourceLink href="https://drive.google.com/file/d/1N029UPbaYD6h9ldAI3KbcgRGC56_Qqcc/view?usp=sharing">
                  📋 Video
                </ResourceLink>
                <ResourceLink href="https://drive.google.com/file/d/1N029UPbaYD6h9ldAI3KbcgRGC56_Qqcc/view?usp=sharing">
                  📋 Doc
                </ResourceLink>
                <ResourceLink href="https://www.geeksforgeeks.org/count-number-subarrays-given-xor/">
                  📋 DOC
                </ResourceLink>
              </>
            }
          />
          <TableRow
            session="Session 17"
            content="Hashing · Prefix Sum · Suffix Sum"
            resources={
              <>
                <ResourceLink href="https://drive.google.com/file/d/1fXzb7EMA72N4SSoRmVSnm0kaheg9BEnI/view?usp=sharing">
                  📋 Video
                </ResourceLink>
                <ResourceLink href="https://docs.google.com/document/d/1AIVgmLNL4VqqHSSemSG387Aib20dTy-aOvJRFpPTMYY/edit?usp=sharing">
                  📋 Doc
                </ResourceLink>
              </>
            }
          />
          <TableRow
            session="Session 18"
            content="Amazon OA 2025 P1"
            resources={
              <>
                <ResourceLink href="https://drive.google.com/file/d/1fXzb7EMA72N4SSoRmVSnm0kaheg9BEnI/view?usp=sharing">
                  📋 Video
                </ResourceLink>
                <ResourceLink href="https://docs.google.com/document/d/1KvjLTpkL1NtQ4ZdkFpWQr1yfWoeW1J3jb1WH4oFTWTc/edit?tab=t.0">
                  📋 Doc
                </ResourceLink>
              </>
            }
          />
          <TableRow
            session="Session 19"
            content="Hashing · Prefix Sum · Suffix Sum"
            resources={
              <>
                <ResourceLink href="https://drive.google.com/file/d/1zkrxWOltuAkak9Y2QDym2RFMUvfmfLQN/view?usp=sharing">
                  📋 Video 1
                </ResourceLink>
                <ResourceLink href="https://drive.google.com/file/d/1Soe1C84BMKDpB6s0DFdNV9ClSKVFUnqp/view?usp=sharing">
                  📋 Video 2
                </ResourceLink>
                <ResourceLink href="https://docs.google.com/document/d/1CDse3gKiQX8uYJV1WDrBiIQauxQgqGD_0Q1GVpp8z2c/edit?tab=t.0">
                  📋 Doc
                </ResourceLink>
              </>
            }
          />
          <TableRow
            session="Session 20"
            content="LeetCode Contest"
            resources={
              <>
                <ResourceLink href="https://drive.google.com/file/d/146MXN1CgzS9B-STumkk_H6R3Q9YL9opl/view?usp=sharing">
                  📋 Video
                </ResourceLink>
                <ResourceLink href="https://docs.google.com/document/d/14VSupMyjmAMM-vyJUWyxauMSy1QZpSGMto7M6qrSJMY/edit?tab=t.0">
                  📋 Doc
                </ResourceLink>
              </>
            }
          />
        </tbody>
      </table>
    </div>
  );
}

function TwoPointerTable() {
  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}
      >
        <thead>
          <tr>
            {["Session", "Content", "Resources", "Tag"].map((h) => (
              <th key={h} style={thStyle}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <TableRow
            session="Master-class"
            content="Two Pointer Template + Master-class"
            resources={
              <>
                <ResourceLink href="https://drive.google.com/file/d/1mMtY4F4BN9ULqeKYb9AoI_N29TWbVMVS/view?usp=sharing">
                  📹 Master Video
                </ResourceLink>
                <ResourceLink href="https://docs.google.com/document/d/1go_h1BaUdOBMSDcMPbwwnQfsXbzZaKh7R9sc0qnKbQE/edit">
                  📋 Very Imp Doc
                </ResourceLink>
              </>
            }
            extra={<ImportanceBadge text="Very Important" />}
          />
          <TableRow
            session="Foundation"
            content="Strong Foundational Video + Google Interview"
            resources={
              <>
                <ResourceLink href="https://drive.google.com/file/d/1JCFrbteuAc3gzQ-CQlbtlg2i8_5FJIW4/view?usp=sharing">
                  📋 Video 1
                </ResourceLink>
                <ResourceLink href="https://drive.google.com/file/d/1eZuRFGFix7aqZZj83KEeMvLyruw04I9b/view?usp=sharing">
                  📋 Google Interview Video
                </ResourceLink>
              </>
            }
            extra={<Badge label="Google" color="#4ade80" />}
          />
          <TableRow
            session="Microsoft OA"
            content="Microsoft Interview Session"
            resources={
              <>
                <ResourceLink href="https://drive.google.com/file/d/1Y8ldbnJNm722U2nCBt5druaqHgGZRm9P/view?usp=sharing">
                  📋 Video
                </ResourceLink>
                <ResourceLink href="https://docs.google.com/document/d/1Yo68_VfR7Vrshq3woEA81scIsq_88Fg-AybOoejL0kE/edit?tab=t.0">
                  📋 Doc
                </ResourceLink>
              </>
            }
            extra={<Badge label="Microsoft" color="#60a5fa" />}
          />
          <TableRow
            session="Google SDE-3 Part 1"
            content="Google SDE-3 Interview Part 1"
            resources={
              <>
                <ResourceLink href="https://drive.google.com/file/d/1ZaW2csWFdSKu_onDtE4i3BVLV0pgO5KG/view?usp=sharing">
                  📋 Video
                </ResourceLink>
                <ResourceLink href="https://docs.google.com/document/d/1HJ-uQ5VpiTRoW50S0L6sootpiOR_gJ1k6vHUxAiVgR0/edit?tab=t.0">
                  📋 DOC
                </ResourceLink>
              </>
            }
            extra={<Badge label="Google" color="#4ade80" />}
          />
          <TableRow
            session="Google SDE-3 Part 2"
            content="Google SDE-3 Interview Part 2"
            resources={
              <>
                <ResourceLink href="https://drive.google.com/file/d/164J1tJJVTy_zhpdUlLi-IBO0hZvB9s3G/view?usp=sharing">
                  📋 Video
                </ResourceLink>
                <ResourceLink href="https://docs.google.com/document/d/1HJ-uQ5VpiTRoW50S0L6sootpiOR_gJ1k6vHUxAiVgR0/edit?tab=t.0">
                  📋 DOC
                </ResourceLink>
              </>
            }
            extra={<Badge label="Google" color="#4ade80" />}
          />
        </tbody>
      </table>
    </div>
  );
}

function BinarySearchTable() {
  const rows = [
    {
      s: "Session 1",
      l: "Interview Level",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1bJiRocf0VKFvI8UM5C5ufXyQ4vbdW3sb/view?usp=share_link">
            Video
          </ResourceLink>
          <ResourceLink href="https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/description/">
            Doc
          </ResourceLink>
        </>
      ),
    },
    {
      s: "Session 2",
      l: "Interview Level",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1HBSa7vQvjEiom_HNyKP3MMi_qe4_5BGg/view?usp=sharing">
            📹 Part 1
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/123JbiIWAkoyvQLcUE_taisJHspzlXRWi4rfk0hQp3gA/edit">
            📹 Part 2
          </ResourceLink>
          <ResourceLink href="https://drive.google.com/file/d/1Mi8PWBHRnZVOJ8zR0ov-vxqlkcV4YjNV/view?usp=sharing">
            📋 Doc
          </ResourceLink>
        </>
      ),
    },
    {
      s: "Session 3",
      l: "Interview Level",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1KM_RftHl-jgLB2Fhzz7RMJvppnKhAQD_/view?usp=share_link">
            Video
          </ResourceLink>
          <ResourceLink href="https://leetcode.com/problems/search-in-rotated-sorted-array/description/">
            DOC
          </ResourceLink>
        </>
      ),
    },
    {
      s: "Session 4",
      l: "Interview Level",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1KM_RftHl-jgLB2Fhzz7RMJvppnKhAQD_/view?usp=share_link">
            Video
          </ResourceLink>
          <ResourceLink href="https://leetcode.com/problems/single-element-in-a-sorted-array/description/">
            DOC
          </ResourceLink>
        </>
      ),
    },
    {
      s: "Session 5",
      l: "Interview Level",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1KM_RftHl-jgLB2Fhzz7RMJvppnKhAQD_/view?usp=share_link">
            Video
          </ResourceLink>
          <ResourceLink href="https://www.geeksforgeeks.org/n-th-root-number/">
            DOC
          </ResourceLink>
        </>
      ),
    },
    {
      s: "Session 6",
      l: "Microsoft OA",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1lVcgFykqTSuZZ-FcFXwV6sLHCfsuO1ww/view?usp=sharing">
            Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1iq1JaJbxu8s0AfAjrktgW7W_FvR2G-Z-RJhTmEavIMQ/edit?tab=t.0">
            Doc
          </ResourceLink>
        </>
      ),
    },
  ];
  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}
      >
        <thead>
          <tr>
            {["Session", "Level", "Resources"].map((h) => (
              <th key={h} style={thStyle}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <TableRow
              key={row.s}
              session={row.s}
              content={<Badge label={row.l} color="#f97316" />}
              resources={row.r}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function GreedyTable() {
  const rows = [
    {
      t: "Introduction",
      c: "Intro + LeetCode Contest",
      p: <Badge label="LeetCode" color="#f59e0b" />,
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1LIvUf6D41tQbdpTw1DmMwiQ7oQlxBIiD/view?usp=sharing">
            📋 Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1prpdZz9FSzItzapuye57jtsnzJoGS2uHJdkJ1fC4uy4/edit">
            📋 Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1prpdZz9FSzItzapuye57jtsnzJoGS2uHJdkJ1fC4uy4/edit">
            📋 DOC 0
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1hEP83rT-_my-H_K_rIDTxdxjpETi4Ni3O0c-pBgJ2o0/edit">
            📋 DOC 1
          </ResourceLink>
        </>
      ),
    },
    {
      t: "Advanced",
      c: "Codeforces (D) Problem Solving",
      p: <Badge label="Codeforces" color="#a78bfa" />,
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1WGZ1_QyhTFS4qHYD9PurOmlpzz7WCTKv/view?usp=sharing">
            📋 Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1h-3UTy-lnT1wtBLn_YU6WVzgpSuitS2Gh12_lvZOCNE/edit?tab=t.0">
            📋 DOC
          </ResourceLink>
        </>
      ),
    },
    {
      t: "Competitive",
      c: "Codechef 1900+ Rated",
      p: <Badge label="CodeChef" color="#fbbf24" />,
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1WGZ1_QyhTFS4qHYD9PurOmlpzz7WCTKv/view?usp=sharing">
            📋 Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1h-3UTy-lnT1wtBLn_YU6WVzgpSuitS2Gh12_lvZOCNE/edit?tab=t.0">
            📋 DOC
          </ResourceLink>
        </>
      ),
    },
    {
      t: "Industry OA",
      c: "IBM OA",
      p: <Badge label="IBM" color="#818cf8" />,
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/10SqF88hqJ2-3XoGQ7Nc9svrOt0kaHAc0/view?usp=sharing">
            📋 Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1G_lYkIlrHg-Jt9P2o5Xdhk80CZu2EexwbJcOoB_w3BI/edit?tab=t.0">
            📋 DOC
          </ResourceLink>
        </>
      ),
    },
    {
      t: "Advanced",
      c: "Codechef Problem Session",
      p: <Badge label="CodeChef" color="#fbbf24" />,
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1Z6iViVKtESmlkYmPOsQz5Bx-J5YWVDpa/view">
            📋 Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1ycX0Br8FYMIbQTp6thDgem6uDmy9Vw2IdwvtfjX0eqg/edit">
            📋 DOC
          </ResourceLink>
        </>
      ),
    },
    {
      t: "Hybrid",
      c: "Greedy + Intuition + Two Pointer",
      p: <Badge label="Goldman Sachs" color="#60a5fa" />,
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1NxZYLtzjHnWXvCbqRCPrg4Vyd1siF0l0/view?usp=sharing">
            📋 Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/12q07uL4qI9Uhdw11WVbMVcXIBtCgzUgLeUg1rxCT8HA/edit?tab=t.0">
            📋 DOC
          </ResourceLink>
        </>
      ),
    },
    {
      t: "Advanced",
      c: "Greedy + Math Analysis",
      p: <Badge label="Atlassian 70LPA" color="#34d399" />,
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1cRbAWnXXMKB0eaUhif7wJWQqswKwjdjN/view?usp=sharing">
            📋 Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1_ncYXR4xSTgDpOnAu1_u2LfHl8hOw-Xejn23W2rlKbY/edit?tab=t.0">
            📋 DOC
          </ResourceLink>
        </>
      ),
    },
  ];
  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}
      >
        <thead>
          <tr>
            {["Topic", "Content", "Platform", "Resources"].map((h) => (
              <th key={h} style={thStyle}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <TableRow
              key={i}
              session={row.t}
              content={
                <>
                  <div
                    style={{
                      color: "#e2e8f0",
                      marginBottom: "6px",
                      fontWeight: 500,
                    }}
                  >
                    {row.c}
                  </div>
                  {row.p}
                </>
              }
              resources={row.r}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RecursionTable() {
  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}
      >
        <thead>
          <tr>
            {["Session", "Content", "Resources"].map((h) => (
              <th key={h} style={thStyle}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <TableRow
            session="Session 1"
            content="Introduction (Explanation by Kumar K)"
            resources={
              <ResourceLink href="https://youtu.be/vky0RHci1Oc">
                Video
              </ResourceLink>
            }
          />
        </tbody>
      </table>
    </div>
  );
}

function DPTable() {
  const rows = [
    {
      s: "Session 1",
      l: <Badge label="Interview Level" color="#f97316" />,
      r: (
        <>
          <ResourceLink href="https://youtu.be/odW68OcWI10">Video</ResourceLink>
          <ResourceLink href="https://www.desiqna.in/dynamic-programming">
            DOC
          </ResourceLink>
        </>
      ),
    },
    {
      s: "Session 2",
      l: <Badge label="Interview Level" color="#f97316" />,
      r: (
        <>
          <ResourceLink href="https://youtu.be/67UUBEWhxQA">Video</ResourceLink>
          <ResourceLink href="https://www.desiqna.in/dp2">DOC</ResourceLink>
        </>
      ),
    },
    {
      s: "Session 3",
      l: <Badge label="Interview Level" color="#f97316" />,
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1aVaVeGDUlkinRW7Z1BTVY59t_exe70iA/view?usp=sharing">
            Video
          </ResourceLink>
          <ResourceLink href="https://www.desiqna.in/dp3">DOC</ResourceLink>
        </>
      ),
    },
    {
      s: "Session 4",
      l: <Badge label="AtCoder DP" color="#a78bfa" />,
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1KKEwaoTZxjRbHNqBMSiK1NsYdN_4ZZ7e/view?usp=sharing">
            Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1k5Nbylqu-yXSlNpeVStlbTrfil75Wnq3VwaVVRoQMy0/edit?usp=sharing">
            DOC
          </ResourceLink>
          <ResourceLink href="https://atcoder.jp/contests/dp/tasks/dp_a">
            AtCoder DP 1
          </ResourceLink>
          <ResourceLink href="https://atcoder.jp/contests/dp/tasks/dp_b">
            AtCoder DP 2
          </ResourceLink>
        </>
      ),
    },
    {
      s: "Session 5",
      l: <Badge label="PayPal OA" color="#60a5fa" />,
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1avmrLmG5iAVLJJZ_H1tIhU5nyIvzLLao/view?usp=sharing">
            Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1tCEKs5DZtb-hILaYNgMNN8SSQBcQLWm33g2YDljrQBg/edit?tab=t.0">
            DOC
          </ResourceLink>
        </>
      ),
    },
  ];
  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}
      >
        <thead>
          <tr>
            {["Session", "Level", "Resources"].map((h) => (
              <th key={h} style={thStyle}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <TableRow
              key={row.s}
              session={row.s}
              content={row.l}
              resources={row.r}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function GraphTable() {
  const rows = [
    {
      s: "Intro",
      c: "Intro to graphs",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/11cqh-AFLRMfWIGc0y455p20z0t15Vezi/view?usp=sharing">
            Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1HMvZeEp4FoziI6KDHbG8mh5tXISIvKIvH5q1HxLUjHE/edit">
            DOC
          </ResourceLink>
        </>
      ),
    },
    {
      s: "Session 1",
      c: "BFS and its applications",
      r: (
        <ResourceLink href="https://www.youtube.com/watch?v=k_h9uTLmsTo&list=PLIp-xrYmLruL4YhgTvj96hPRysCD5rm97&ab_channel=KumarK">
          ✅ Video
        </ResourceLink>
      ),
    },
    {
      s: "Session 2",
      c: "BFS — Graph OA level (Thoughts + Intuition)",
      r: (
        <>
          <ResourceLink href="https://www.youtube.com/watch?v=k_h9uTLmsTo&list=PLIp-xrYmLruL4YhgTvj96hPRysCD5rm97&ab_channel=KumarK">
            ✅ Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1y49-iZPEAEOVJabDJ0dvdXLDDn_cdT8Db83xU_ezyNs/edit?tab=t.0">
            DOC
          </ResourceLink>
        </>
      ),
    },
    {
      s: "Session 3",
      c: "BFS — Intermediate Level Trick + Understanding",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1jYgYAG2cXkk2c-xy02IgnKwJTakAlBqX/view">
            ✅ Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1y49-iZPEAEOVJabDJ0dvdXLDDn_cdT8Db83xU_ezyNs/edit?tab=t.0">
            DOC
          </ResourceLink>
        </>
      ),
    },
    {
      s: "Session 4",
      c: "BFS — Uber SDE Interview 2025",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1AsUe4wmxd4XvZ2ldeiJkLHfGoJ98R1Bv/view">
            ✅ Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1y49-iZPEAEOVJabDJ0dvdXLDDn_cdT8Db83xU_ezyNs/edit?tab=t.0">
            DOC
          </ResourceLink>
        </>
      ),
    },
    {
      s: "Session 5",
      c: "DFS Master Session (Thoughts + Process + Intuition)",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/12khoQ6f2H1YLISrKdE2eyehpJwb1BHkF/view?usp=sharing">
            ✅ Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/178xP-4NLVg-160QyPYxbdVzLjcCow3X46fdd83HT_H0/edit">
            DOC
          </ResourceLink>
        </>
      ),
    },
  ];
  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}
      >
        <thead>
          <tr>
            {["Session", "Content", "Resources"].map((h) => (
              <th key={h} style={thStyle}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <TableRow
              key={row.s}
              session={row.s}
              content={row.c}
              resources={row.r}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MathTable() {
  const rows = [
    {
      s: "Modulo Knowledge",
      c: "Fundamental concepts",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1BK41aHry_nU_RxI_U9xSUKOMuc7BioAH/view?usp=sharing">
            📋 Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1H8obAFY6lkBeJus2cBe0FYtvoXgvyGmdhgaovr1N28A/edit">
            📋 DOC
          </ResourceLink>
        </>
      ),
    },
    {
      s: "Math (nCR)",
      c: "Foundational Concept",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1YqKzjNopb-94Wqm2ZaSMVd-eT4Jj3vkP/view?usp=sharing">
            📋 Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1NvETpx6f5WlgjPsthyiYgnLOq5hm10j31H0CxOp0b80/edit?tab=t.0">
            📋 DOC
          </ResourceLink>
        </>
      ),
    },
    {
      s: "Factor + Prime Factor",
      c: "Intro 0",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1ThcGpV6DVjrXG_J5sgsFKw6CN4a5FFkV/view?usp=sharing">
            📋 Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/15ZFZuxIGZgwbrT9NeBfUT00c-6KMjpuN-M7JRl8HFVI/edit?usp=sharing">
            📋 DOC
          </ResourceLink>
        </>
      ),
    },
    {
      s: "Factor + Prime Factor",
      c: "Intro 1",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1ThcGpV6DVjrXG_J5sgsFKw6CN4a5FFkV/view?usp=sharing">
            📋 Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/15ZFZuxIGZgwbrT9NeBfUT00c-6KMjpuN-M7JRl8HFVI/edit?usp=sharing">
            📋 DOC
          </ResourceLink>
        </>
      ),
    },
    {
      s: "Factor + Prime Factor",
      c: "Codechef Contest P0, P1",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1ginV-ZWVf-iE_KBSRWeWaoMhnER0hTq0/view?usp=sharing">
            📋 Video 1
          </ResourceLink>
          <ResourceLink href="https://drive.google.com/file/d/1w6MQnIwMLYmFgq7SM04brNFxm7sAGKBd/view?usp=sharing">
            📋 Video 2
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/15ZFZuxIGZgwbrT9NeBfUT00c-6KMjpuN-M7JRl8HFVI/edit?usp=sharing">
            📋 DOC
          </ResourceLink>
        </>
      ),
    },
    {
      s: "Factor Optimization",
      c: "Google SDE-2 Interview",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1_85y4J9Qz4Nbm9M5Y3_j0TvcvNfBImoX/view?usp=sharing">
            📋 Video 1
          </ResourceLink>
          <ResourceLink href="https://drive.google.com/file/d/1eKbOeqZJTuA373LPW8RkVEJAy5TDEd0S/view?usp=sharing">
            📋 Video 2
          </ResourceLink>
          <ResourceLink href="https://drive.google.com/file/d/15je83OPb5H1Frc91tQ6CxNcun38rQlbX/view?usp=sharing">
            📋 Video 3
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1lL9K7c5REKXIl6PKm7AV__hH5n6jU5B8XJTNus9Km5s/edit?tab=t.0">
            📋 DOC
          </ResourceLink>
        </>
      ),
    },
  ];
  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}
      >
        <thead>
          <tr>
            {["Topic", "Content", "Resources"].map((h) => (
              <th key={h} style={thStyle}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <TableRow
              key={i}
              session={row.s}
              content={row.c}
              resources={row.r}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
function TreesTable() {
  const rows = [
    {
      s: "Session 1",
      c: "Fundamental tree concepts",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1QsrOkTm1xPbRtMC0T78hPF6iXWkfOn1q/view?usp=sharing">
            📋 Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1S8zLM0nvHY3OrIUwTjJAkg6misgu7CjIbIqYPMtdbnY/edit">
            📋 DOC
          </ResourceLink>
        </>
      ),
    },
    {
      s: "Session 2",
      c: "Advanced tree traversal",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1I8nsaqmppLqep38pzoShu44Kh-TWdulx/view?usp=sharing">
            📋 Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/11_n4swLlRGHHgVzZV9BCgpjZ5mpY5BHLuS1gp7PTazk/edit">
            📋 DOC
          </ResourceLink>
        </>
      ),
    },
    {
      s: "Session 3",
      c: "Google SWE Intern OA",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1Sa1XGzsWO-l2avRs4L02al04abY7KCnQ/view?usp=sharing">
            📋 Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1yV1H5gJBn7SVYXiWOLL_kSWHZA-2bDrjjyF8MLRMW_I/edit?tab=t.0">
            📋 DOC
          </ResourceLink>
        </>
      ),
    },
    {
      s: "Session 4",
      c: "Tree optimization techniques",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1XxylhrHq02FVYXna66dj5FnUN75SNAjG/view?usp=sharing">
            📋 Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/11_n4swLlRGHHgVzZV9BCgpjZ5mpY5BHLuS1gp7PTazk/edit">
            📋 DOC
          </ResourceLink>
        </>
      ),
    },
    {
      s: "Session 5",
      c: "VmWare OA",
      r: (
        <>
          <ResourceLink href="https://drive.google.com/file/d/1JodwZaaFIYxXsg6qVbMVg_vz7HcfnNzd/view?usp=sharing">
            📋 Video
          </ResourceLink>
          <ResourceLink href="https://docs.google.com/document/d/1e3HmIlhVlT4-WEzNy5TMb0k3DLW6jZdOzy584guWgyw/edit">
            📋 DOC
          </ResourceLink>
        </>
      ),
    },
  ];
  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}
      >
        <thead>
          <tr>
            {["Session", "Content", "Resources"].map((h) => (
              <th key={h} style={thStyle}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <TableRow
              key={row.s}
              session={row.s}
              content={row.c}
              resources={row.r}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Section metadata ─────────────────────────────────────────────────────────
const SECTION_META = [
  {
    key: "hashing",
    icon: "🔢",
    label: "Hashing · Prefix Sum · Suffix Sum",
    accent: GREEN,
    sessions: 20,
    tag: "Foundation",
    Table: HashingTable,
  },
  {
    key: "twoPointer",
    icon: "👉",
    label: "Two Pointer",
    accent: "#60a5fa",
    sessions: 5,
    tag: "Core",
    Table: TwoPointerTable,
  },
  {
    key: "binarySearch",
    icon: "🔍",
    label: "Binary Search",
    accent: "#f97316",
    sessions: 6,
    tag: "Core",
    Table: BinarySearchTable,
  },
  {
    key: "greedy",
    icon: "🎯",
    label: "Greedy Algorithms",
    accent: "#fbbf24",
    sessions: 7,
    tag: "Advanced",
    Table: GreedyTable,
  },
  {
    key: "recursion",
    icon: "🌀",
    label: "Recursion",
    accent: "#a78bfa",
    sessions: 1,
    tag: "Foundation",
    Table: RecursionTable,
  },
  {
    key: "dp",
    icon: "📊",
    label: "Dynamic Programming",
    accent: "#06B6D4",
    sessions: 5,
    tag: "Advanced",
    Table: DPTable,
  },
  {
    key: "graph",
    icon: "🕸️",
    label: "Graph",
    accent: GREEN,
    sessions: 6,
    tag: "Advanced",
    Table: GraphTable,
  },
  {
    key: "math",
    icon: "🧮",
    label: "Math",
    accent: "#f87171",
    sessions: 6,
    tag: "Core",
    Table: MathTable,
  },
  {
    key: "trees",
    icon: "🌳",
    label: "Trees",
    accent: "#34d399",
    sessions: 5,
    tag: "Advanced",
    Table: TreesTable,
  },
];

// ─── Topic Card (navigation grid) ─────────────────────────────────────────────
function TopicCard({ meta, isOpen, onClick }) {
  const [hovered, setHovered] = useState(false);
  const active = isOpen || hovered;
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: active
          ? `linear-gradient(135deg, ${meta.accent}18 0%, rgba(0,0,0,0.3) 100%)`
          : "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
        border: `1px solid ${active ? meta.accent + "50" : "rgba(255,255,255,0.07)"}`,
        borderRadius: "12px",
        padding: "18px 16px",
        cursor: "pointer",
        textAlign: "left",
        transition: "all 0.25s ease",
        boxShadow: active
          ? `0 4px 24px ${meta.accent}18, inset 0 1px 0 rgba(255,255,255,0.08)`
          : "inset 0 1px 0 rgba(255,255,255,0.04)",
        backdropFilter: "blur(12px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle top highlight line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "1px",
          background: active
            ? `linear-gradient(90deg, transparent, ${meta.accent}60, transparent)`
            : "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)",
          transition: "all 0.25s",
        }}
      />

      <div style={{ fontSize: "22px", marginBottom: "10px", display: "block" }}>
        {meta.icon}
      </div>
      <div
        style={{
          fontSize: "12px",
          fontWeight: 700,
          color: active ? meta.accent : TEXT_MID,
          marginBottom: "6px",
          lineHeight: 1.3,
          transition: "color 0.2s",
        }}
      >
        {meta.label}
      </div>
      <div
        style={{
          fontSize: "10px",
          color: TEXT_DIM,
          fontFamily: "'JetBrains Mono', monospace",
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}
      >
        <span
          style={{
            display: "inline-block",
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: active ? meta.accent : TEXT_DIM,
            transition: "background 0.2s",
          }}
        />
        {meta.sessions} sessions
      </div>
    </button>
  );
}

// ─── Accordion Section Header ─────────────────────────────────────────────────
function SectionHeader({ meta, isOpen, onToggle }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={() => onToggle(meta.key)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: "100%",
        border: "none",
        cursor: "pointer",
        textAlign: "left",
        padding: "18px 24px",
        display: "flex",
        alignItems: "center",
        gap: "16px",
        transition: "all 0.2s",
        borderBottom: isOpen ? `1px solid ${meta.accent}18` : "none",
        background: isOpen
          ? `linear-gradient(90deg, ${meta.accent}0a 0%, transparent 60%)`
          : hovered
            ? "rgba(255,255,255,0.015)"
            : "transparent",
      }}
    >
      <div
        style={{
          width: "42px",
          height: "42px",
          borderRadius: "10px",
          flexShrink: 0,
          background: isOpen ? `${meta.accent}18` : "rgba(255,255,255,0.04)",
          border: `1px solid ${isOpen ? meta.accent + "45" : "rgba(255,255,255,0.07)"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "20px",
          boxShadow: isOpen ? `0 0 20px ${meta.accent}25` : "none",
          transition: "all 0.2s",
        }}
      >
        {meta.icon}
      </div>

      <div style={{ flex: 1 }}>
        <div
          style={{
            fontSize: "15px",
            fontWeight: 700,
            color: isOpen ? TEXT : "#8a9db5",
            letterSpacing: "-0.2px",
            transition: "color 0.2s",
          }}
        >
          {meta.label}
        </div>
        <div
          style={{
            fontSize: "11px",
            color: TEXT_DIM,
            marginTop: "3px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          <span>{meta.sessions} sessions</span>
          <span style={{ color: "#1a2d3f" }}>·</span>
          <span
            style={{
              color: isOpen ? meta.accent : TEXT_DIM,
              transition: "color 0.2s",
            }}
          >
            {meta.tag}
          </span>
        </div>
      </div>

      {/* Thin accent bar */}
      <div
        style={{
          width: "48px",
          height: "3px",
          background: "rgba(255,255,255,0.05)",
          borderRadius: "2px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: isOpen ? "100%" : "0%",
            background: `linear-gradient(90deg, ${meta.accent}, ${meta.accent}80)`,
            height: "100%",
            transition: "width 0.4s ease",
            borderRadius: "2px",
          }}
        />
      </div>

      <div
        style={{
          width: "26px",
          height: "26px",
          borderRadius: "6px",
          background: isOpen ? `${meta.accent}18` : "transparent",
          border: `1px solid ${isOpen ? meta.accent + "35" : "rgba(255,255,255,0.07)"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: isOpen ? meta.accent : TEXT_DIM,
          fontSize: "13px",
          transition: "all 0.2s",
          transform: isOpen ? "rotate(180deg)" : "none",
          flexShrink: 0,
        }}
      >
        ▾
      </div>
    </button>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function DSAStudyPlanner() {
  const initOpen = Object.fromEntries(
    SECTION_META.map((m, i) => [m.key, i === 0]),
  );
  const [openSections, setOpenSections] = useState(initOpen);

  const toggleSection = (key) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const jumpTo = (key) => {
    setOpenSections((prev) => ({
      ...Object.fromEntries(Object.keys(prev).map((k) => [k, false])),
      [key]: true,
    }));
    setTimeout(() => {
      document
        .getElementById(`section-${key}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        // Unified hero-matched background: deep navy with subtle teal tint
        background: `radial-gradient(ellipse 80% 50% at 50% -10%, rgba(0,180,140,0.12) 0%, transparent 60%),
                   radial-gradient(ellipse 60% 40% at 80% 20%, rgba(0,120,160,0.08) 0%, transparent 50%),
                   linear-gradient(180deg, #070d12 0%, #060b10 50%, #050a0f 100%)`,
        fontFamily: "'DM Sans', -apple-system, sans-serif",
        color: TEXT,
        position: "relative",
      }}
    >
      {/* Subtle grid overlay — matches hero texture */}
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

      {/* Top atmospheric glow — matches hero's teal radial */}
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

      {/* Secondary blue-teal accent glow */}
      <div
        style={{
          position: "fixed",
          top: "30%",
          left: "-150px",
          width: "450px",
          height: "450px",
          background:
            "radial-gradient(circle, rgba(0,140,200,0.07) 0%, transparent 65%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Bottom depth glow */}
      <div
        style={{
          position: "fixed",
          bottom: "-200px",
          left: "-100px",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 24px 80px",
        }}
      >
        {/* ── Topic Navigation Grid ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))",
            gap: "10px",
            marginBottom: "40px",
          }}
        >
          {SECTION_META.map((meta) => (
            <TopicCard
              key={meta.key}
              meta={meta}
              isOpen={openSections[meta.key]}
              onClick={() => jumpTo(meta.key)}
            />
          ))}
        </div>

        {/* ── Accordion sections ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {SECTION_META.map((meta) => {
            const TableComponent = meta.Table;
            return (
              <div
                key={meta.key}
                id={`section-${meta.key}`}
                style={{
                  borderRadius: "12px",
                  // Glassmorphic surface: same atmospheric depth as the hero cards
                  background: openSections[meta.key]
                    ? `linear-gradient(135deg, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0.02) 100%)`
                    : `linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.015) 100%)`,
                  border: `1px solid ${openSections[meta.key] ? meta.accent + "30" : "rgba(255,255,255,0.07)"}`,
                  overflow: "hidden",
                  transition:
                    "border-color 0.25s, box-shadow 0.25s, background 0.25s",
                  boxShadow: openSections[meta.key]
                    ? `0 8px 32px rgba(0,0,0,0.4), 0 0 40px ${meta.accent}0c, inset 0 1px 0 rgba(255,255,255,0.08)`
                    : "0 2px 8px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.04)",
                  backdropFilter: "blur(16px)",
                }}
              >
                <SectionHeader
                  meta={meta}
                  isOpen={openSections[meta.key]}
                  onToggle={toggleSection}
                />
                {openSections[meta.key] && (
                  <div
                    style={{
                      animation: "fadeSlide 0.2s ease",
                      borderTop: `1px solid rgba(255,255,255,0.06)`,
                      background: "rgba(0,0,0,0.25)",
                    }}
                  >
                    <TableComponent />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div
          style={{
            marginTop: "60px",
            paddingTop: "20px",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "10px",
          }}
        ></div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap');
        @keyframes fadeSlide { from{opacity:0;transform:translateY(-6px)} to{opacity:1;transform:translateY(0)} }
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:5px;height:5px}
        ::-webkit-scrollbar-track{background:rgba(0,0,0,0.3)}
        ::-webkit-scrollbar-thumb{background:rgba(0,229,160,0.3);border-radius:2px}
        ::-webkit-scrollbar-thumb:hover{background:rgba(0,229,160,0.6)}
        ::selection{background:rgba(0,229,160,0.2);color:#fff}
      `}</style>
    </div>
  );
}
