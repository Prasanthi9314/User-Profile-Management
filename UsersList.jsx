import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import LogoBox from "../components/LogoBox";
import UsersTable from "../components/UsersTable";
import UserFormDrawer from "../components/UserFormDrawer";

const DEFAULT_USERS = [
  { id: 1, name: "Dave Richards", email: "dave@mail.com", phone: "+91 8332883854" },
  { id: 2, name: "Abhishek Hari", email: "hari@mail.com", phone: "+91 9741234567" },
  { id: 3, name: "Nishta Gupta", email: "nishta@mail.com", phone: "+91 9887766554" }
];

function getStoredUsers() {
  const raw = localStorage.getItem("users");
  if (!raw) {
    localStorage.setItem("users", JSON.stringify(DEFAULT_USERS));
    return DEFAULT_USERS;
  }
  try {
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr) || arr.length === 0) {
      localStorage.setItem("users", JSON.stringify(DEFAULT_USERS));
      return DEFAULT_USERS;
    }
    return arr;
  } catch {
    localStorage.setItem("users", JSON.stringify(DEFAULT_USERS));
    return DEFAULT_USERS;
  }
}

export default function UsersList() {
  const [users, setUsers] = useState(getStoredUsers());
  const [showDrawer, setShowDrawer] = useState(false);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  function handleAddUser(user) {
    const newUser = { ...user, id: Date.now() };
    setUsers([...users, newUser]);
    setShowDrawer(false);
  }
  function handleDelete(user) {
    setUsers(users.filter(u => u.id !== user.id));
  }

  return (
    <div style={{ background: "#f7f7fa", minHeight: "100vh" }}>
      <Navbar />
      <div className="container" style={{ paddingTop: "32px" }}>
        <LogoBox />
        <div className="mt-3 mb-2 d-flex justify-content-end">
          <button className="btn btn-primary" onClick={() => setShowDrawer(true)}>
            + Add user
          </button>
        </div>
        <UsersTable
          users={users}
          onView={user => (window.location.href = `/profile/${user.id}`)}
          onDelete={handleDelete}
        />
        <UserFormDrawer
          show={showDrawer}
          onClose={() => setShowDrawer(false)}
          onSave={handleAddUser}
        />
      </div>
    </div>
  );
}
