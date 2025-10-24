import React from "react";
export default function ProfileEducation({ user }) {
  return (
    <div className="bg-white rounded-4 shadow-sm p-4 mb-5" style={{ border: "none" }}>
      <div className="d-flex align-items-center justify-content-between mb-3">
        <span style={{ fontWeight: 600, fontSize: 20 }}>Education Details</span>
        <button className="btn p-2 rounded-3" style={{ background: "#f8f4fe", color: "#ad82ff" }}>
          <i className="bi bi-pencil"></i>
        </button>
      </div>
      <div className="row gy-4 gx-3">
        <div className="col-md-6">
          <label>School / College</label>
          <input className="form-control" placeholder="e.g. Lincoln College" />
        </div>
        <div className="col-md-6">
          <label>Highest degree or equivalent</label>
          <input className="form-control" placeholder="e.g. Bachelors in Technology" />
        </div>
        <div className="col-md-6">
          <label>Course</label>
          <input className="form-control" placeholder="e.g. Computer science engineering" />
        </div>
        <div className="col-md-3">
          <label>Year of completion</label>
          <input className="form-control" placeholder="YYYY" />
        </div>
        <div className="col-md-3">
          <label>Grade</label>
          <input className="form-control" placeholder="Enter here" />
        </div>
      </div>
      <div className="mt-5 d-flex align-items-center justify-content-between mb-3">
        <span style={{ fontWeight: 600, fontSize: 20 }}>Skills & Projects</span>
        <button className="btn p-2 rounded-3" style={{ background: "#f8f4fe", color: "#ad82ff" }}>
          <i className="bi bi-pencil"></i>
        </button>
      </div>
      <div className="row gy-4 gx-3">
        <div className="col-md-6">
          <label>Skills</label>
          <textarea className="form-control" placeholder="Enter here" rows={3} />
        </div>
        <div className="col-md-6">
          <label>Projects</label>
          <textarea className="form-control" placeholder="Enter here" rows={3} />
        </div>
      </div>
    </div>
  );
}
