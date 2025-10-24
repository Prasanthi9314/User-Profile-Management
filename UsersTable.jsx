import React from "react";
export default function UsersTable({ users, onView, onDelete }) {
  return (
    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius:16 }}>
      <div className="card-body px-0 pt-2 pb-0">
        <table className="table mb-0">
          <thead style={{background:"#fafaff"}}>
            <tr>
              <th style={{fontWeight:500}}>Sr. No</th>
              <th style={{fontWeight:500}}>User name</th>
              <th style={{fontWeight:500}}>E-mail</th>
              <th style={{fontWeight:500}}>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, idx) => (
              <tr key={u.id}>
                <td>{idx + 1}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  <button
                    className="btn p-0 me-2"
                    onClick={() => onView(u)}
                    title="View"
                    style={{ color: "#A1A1B6", fontSize: 18, background: "none" }}
                  >
                    <i className="bi bi-eye"></i>
                  </button>
                  <button
                    className="btn p-0"
                    onClick={() => onDelete(u)}
                    title="Delete"
                    style={{ color: "#A1A1B6", fontSize: 18, background: "none" }}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
