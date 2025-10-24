import React from "react";
export default function ProfileTabs({ activeTab, setActiveTab }) {
  const tabs = [
    "Basic info",
    "Education & skills",
    "Experience"
  ];
  return (
    <div className="d-flex align-items-center gap-2 mb-4" style={{marginLeft:2}}>
      {tabs.map((tab, idx) => (
        <button
          key={tab}
          className={`btn rounded-4 ${activeTab===idx?"":"btn-outline-light"}`}
          style={{
            color: activeTab===idx ? "#8248e7" : "#676178",
            fontWeight:600,
            background: activeTab===idx ? "#f6f0ff" : "#f9f7fc",
            border:0, fontSize:17, boxShadow:activeTab===idx?"0 3px 11px #f2eaff":"none"
          }}
          onClick={() => setActiveTab(idx)}
        >
          {tab}
          {activeTab===idx && <span style={{ marginLeft: 8, fontSize: 21, color:"#ed95d5", verticalAlign:"middle" }}>•</span>}
        </button>
      ))}
    </div>
  );
}
