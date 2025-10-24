import React from "react";
export default function Navbar() {
  return (
    <div
      className="bg-white d-flex align-items-center justify-content-end px-4"
      style={{
        height: "64px",
        borderBottom: "1.5px solid #f2f0fa",
        boxShadow: "0 1px 12px #f3f0ff"
      }}
    >
      <div className="d-flex align-items-center" style={{ gap: "18px" }}>
        <i className="bi bi-headphones" style={{ color: "#b2b2b2", fontSize: "1.2rem" }}></i>
        <i className="bi bi-bell" style={{ color: "#b2b2b2", fontSize: "1.2rem" }}></i>
        <i className="bi bi-person-circle" style={{ color: "#b2b2b2", fontSize: "1.45rem" }}></i>
      </div>
    </div>
  );
}
