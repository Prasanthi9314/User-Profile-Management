import React, { useState } from "react";
export default function UserFormDrawer({ show, onClose, onSave }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  if (!show) return null;

  return (
    <div>
      {/* Overlay */}
      <div className="position-fixed top-0 start-0 w-100 h-100"
        style={{ background:"rgba(45,40,80,.13)", zIndex:1040 }}/>
      {/* Drawer */}
      <div className="position-fixed top-0 end-0 bg-white"
        style={{ width: "44vw", maxWidth: 590, height: "100vh",
                 zIndex: 1050, boxShadow: "0 0 28px 12px #deddf5", borderLeft: "3px solid #ede2ff" }}>
        <div className="px-4 pt-4 pb-1 d-flex justify-content-between align-items-center"
          style={{ borderBottom: "1px solid #f4f0fa" }}>
          <h5 className="mb-0 fw-semibold">Add User</h5>
          <button className="btn-close" onClick={onClose}></button>
        </div>
        <form className="p-4 pb-0">
          <div className="mb-4">
            <label className="form-label mb-1">Name of the user</label>
            <input className="form-control" value={name} onChange={e=>setName(e.target.value)} placeholder="Type here" />
          </div>
          <div className="row mb-2">
            <div className="col">
              <label className="form-label mb-1">E-mail</label>
              <input className="form-control" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Type here" />
            </div>
            <div className="col">
              <label className="form-label mb-1">Contact</label>
              <input className="form-control" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Type here" />
            </div>
          </div>
        </form>
        <div className="d-flex justify-content-end gap-2 px-4 pb-4 pt-2">
          <button className="btn" style={{background:"#f8f6ff",color:"#9e6cff",fontWeight:500}}
            onClick={onClose} type="button">Cancel</button>
          <button
            className="btn"
            style={{background:"#825AF7",color:"#fff",fontWeight:500}}
            type="button"
            onClick={()=>{
              onSave({ name, email, phone });
              setName(""); setEmail(""); setPhone("");
              onClose();
            }}
          >Add</button>
        </div>
      </div>
    </div>
  );
}
