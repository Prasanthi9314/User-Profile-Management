import React from "react";
export default function LogoBox() {
  return (
    <div style={{ display: "inline-block", marginTop: 6, marginLeft: 10, marginBottom: 2 }}>
      {/* Main rectangle logo */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <svg width={110} height={45} viewBox="0 0 110 45" style={{ background: "#fff" }}>
          {/* Border */}
          <rect
            x="2"
            y="2"
            width="106"
            height="41"
            rx="2.5"
            stroke="#111"
            strokeWidth="3"
            fill="#fff"
          />
          {/* LOGO text */}
          <text
            x="55" y="30"
            fontFamily="Arial Black,Arial,sans-serif"
            fontWeight="bold"
            fontSize="22"
            textAnchor="middle"
            alignmentBaseline="middle"
            fill="#111"
            letterSpacing="-2px"
          >
            LOGO
          </text>
        </svg>
        {/* ESTD 2025 */}
        <div style={{
          marginTop: 2,
          textAlign: "center",
          fontFamily: "Arial, Helvetica, sans-serif",
          color: "#222",
          fontSize: 12,
          lineHeight: "1.15"
        }}>
          <div style={{ fontWeight: 500 }}>ESTD</div>
          <div style={{ fontWeight: 700, marginTop: -2 }}>2025</div>
        </div>
      </div>
    </div>
  );
}
