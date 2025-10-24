import React, { useState } from "react";

export default function ProfileHeader({ user = {} }) {
  const [hover, setHover] = useState(false);

  return (
    <div className="d-flex align-items-center bg-white px-5 py-4 rounded-4 shadow-sm mb-4"
      style={{ minHeight: 180, position: "relative", boxShadow: "0 3px 28px #f1edff", border: "none" }}>
      
      {/* Profile Image with Hover Edit */}
      <div
        className="position-relative d-flex align-items-center justify-content-center"
        style={{
          width: 152, height: 152, borderRadius: "50%",
          background: "#f6f4fd", border: "3px solid #f4edff", marginRight: 32,
          cursor: "pointer", transition: ".2s"
        }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <i className="bi bi-person" style={{ fontSize: "5rem", color: "#b19ae6", opacity: hover ? 0.34 : 1, transition: ".2s" }}></i>
        {/* Pencil icon appears on hover */}
        {hover &&
          <span
            style={{
              position: "absolute",
              left: "50%", top: "50%",
              transform: "translate(-50%,-50%)",
              background: "#ece6ff",
              borderRadius: "50%",
              padding: 16,
              boxShadow: "0 1px 18px #ebe1fa",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <i className="bi bi-pencil" style={{ fontSize: 28, color: "#9f6cff" }}></i>
          </span>
        }
      </div>

      {/* Details */}
      <div style={{ marginTop: 16 }}>
        <div style={{ fontWeight: 600, fontSize: "2rem", color: "#333" }}>{user.name}</div>
        <div style={{ color: "#8e89a9", fontSize: 19 }}>{user.email} <i className="bi bi-clipboard ms-2" style={{ fontSize: 15 }}></i></div>
        <div style={{ color: "#8e89a9", fontSize: 19, marginTop: 2 }}>{user.phone || ""}</div>
      </div>
    </div>
  );
}
