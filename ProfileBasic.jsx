import React from "react";
export default function ProfileBasic({ user }) {
  return (
    <div className="bg-white rounded-4 shadow-sm p-4 mb-5" style={{border:"none"}}>
      <div className="d-flex align-items-center justify-content-between mb-3">
        <span style={{ fontWeight: 600, fontSize: 20 }}>Basic Details</span>
        <button className="btn p-2 rounded-3" style={{background:"#f8f4fe",color:"#ad82ff"}}><i className="bi bi-pencil"></i></button>
      </div>
      <div className="row gy-4 gx-3">
        <div className="col-md-4"><label>First name</label>
          <input className="form-control" placeholder="e.g. John"/>
        </div>
        <div className="col-md-4"><label>Last name</label>
          <input className="form-control" placeholder="e.g. Doe"/>
        </div>
        <div className="col-md-4"><label>Email ID</label>
          <input className="form-control" placeholder="e.g. mrnobody@mail.com"/>
        </div>
        <div className="col-md-4"><label>Year of birth</label>
          <input className="form-control" placeholder="YYYY"/>
        </div>
        <div className="col-md-4"><label>Gender</label>
          <select className="form-select"><option>Select an option</option></select>
        </div>
        <div className="col-md-4"><label>Phone number</label>
          <div className="input-group">
            <span className="input-group-text"><img src="https://hatscripts.github.io/circle-flags/flags/in.svg" width="20"/></span>
            <input className="form-control" placeholder="8332883854"/>
          </div>
        </div>
        <div className="col-md-4"><label>Alternate Phone no</label>
          <input className="form-control" placeholder="e.g. 9876543210"/>
        </div>
        <div className="col-md-4"><label>Pincode</label>
          <input className="form-control" placeholder="Enter here"/>
        </div>
        <div className="col-md-4"><label>Domicile state</label>
          <select className="form-select"><option>Select an option</option></select>
        </div>
        <div className="col-md-8"><label>Address</label>
          <input className="form-control" placeholder="Enter here"/>
        </div>
        <div className="col-md-4"><label>Domicile country</label>
          <select className="form-select"><option>Select an option</option></select>
        </div>
      </div>
    </div>
  );
}
