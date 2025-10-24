import React from "react";
export default function ProfileExperience({ user }) {
  return (
    <div>
      <div className="bg-white rounded-4 shadow-sm p-4 mb-5" style={{ border: "none" }}>
        <div className="d-flex align-items-center justify-content-between mb-3">
          <span style={{ fontWeight: 600, fontSize: 20 }}>Work Experience</span>
          <button className="btn p-2 rounded-3" style={{ background: "#f8f4fe", color: "#ad82ff" }}>
            <i className="bi bi-pencil"></i>
          </button>
        </div>
        {/* Two work experience "blocks" */}
        {[1, 2].map(n => (
          <div className="row gy-3 gx-3 mb-2" key={n} style={{ borderLeft: n === 2 ? "2.5px solid #f4edff" : "none", paddingLeft: n === 2 ? "16px" : 0 }}>
            <div className="col-md-9">
              <input className="form-control" placeholder="e.g. Technology"/>
            </div>
            <div className="col-md-3">
              <span style={{ opacity: .88, fontSize: 15 }}>Experience</span>
              <select className="form-select mt-2"><option>Select an option</option></select>
            </div>
            <div className="col-md-10 offset-md-1">
              <input className="form-control" placeholder="e.g. MERN Stack"/>
            </div>
          </div>
        ))}
      </div>
      <div className="row gx-4">
        {/* LinkedIn */}
        <div className="col-md-6">
          <div className="bg-white rounded-4 shadow-sm p-4 mb-4" style={{ border: "none" }}>
            <div className="d-flex align-items-center justify-content-between mb-1">
              <span style={{ fontWeight: 600, fontSize: 18 }}>LinkedIn</span>
              <button className="btn p-2 rounded-3" style={{ background: "#f8f4fe", color: "#ad82ff" }}>
                <i className="bi bi-pencil"></i>
              </button>
            </div>
            <div>
              <label>Profile URL</label>
              <input className="form-control" placeholder="linkedin.com/in/mrbean"/>
            </div>
          </div>
        </div>
        {/* Resume */}
        <div className="col-md-6">
          <div className="bg-white rounded-4 shadow-sm p-4 mb-4" style={{ border: "none" }}>
            <div className="d-flex align-items-center justify-content-between mb-1">
              <span style={{ fontWeight: 600, fontSize: 18 }}>Resume</span>
              <button className="btn p-2 rounded-3" style={{ background: "#f8f4fe", color: "#ad82ff" }}>
                <i className="bi bi-pencil"></i>
              </button>
            </div>
            <div className="d-flex align-items-center gap-3">
              <i className="bi bi-file-earmark-text fs-3 text-secondary"></i>
              <span className="flex-grow-1">myresume.pdf</span>
              <button className="btn btn-light px-3 rounded-4 border" style={{ borderColor:"#ece2ff", color:"#885ee6" }}>
                View
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
