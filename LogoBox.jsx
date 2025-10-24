import React from "react";
export default function LogoBox() {
  return (
    <div style={{
      display: "inline-block",
      margin: "16px 0 22px 0"
    }}>
      <svg width="120" height="48" viewBox="0 0 120 48" fill="none" xmlns="http://www.w3.org/2000/svg"
           style={{ display:"block", background:"#fff", border: "2px solid #111", borderRadius: "2.5px" }}>
        <rect x="1.5" y="1.5" width="117" height="45" rx="2.8" fill="#fff"/>
        <rect x="1.5" y="1.5" width="117" height="45" rx="2.8" stroke="#111" strokeWidth="3"/>
        <text x="60" y="26" textAnchor="middle" alignmentBaseline="middle"
              fontWeight="900" fontFamily="Arial,Inter,Helvetica" fontSize="26" fill="#111">
          LOGO
        </text>
      </svg>
      {/* Stylized barcode/text below */}
      <div style={{
        fontSize: 8, fontWeight: 600, fontFamily: "monospace",
        letterSpacing: "1.5px", color: "#111", textAlign: "center"
      }}>
        |▂▅▇▂|&nbsp;&nbsp;SM
      </div>
    </div>
  );
}
