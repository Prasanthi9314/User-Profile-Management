import React from "react";

export default function ExperienceForm({ user }) {
  return (
    <form className="row g-3">
      <div>
        <b>Work Experience</b>
        <input className="form-control mb-2" placeholder="Domain" />
        <input className="form-control mb-2" placeholder="Sub-domain" />
        <select className="form-select mb-2">
          <option>Select experience</option>
          <option>Fresher</option>
          <option>1-2 Years</option>
          <option>3+ Years</option>
        </select>
      </div>
      <div>
        <b>LinkedIn</b>
        <input className="form-control mb-3" placeholder="Profile URL" />
        <b>Resume</b>
        <input className="form-control mb-2" placeholder="Resume" />
        <button className="btn btn-outline-primary mt-1">View</button>
      </div>
    </form>
  );
}
