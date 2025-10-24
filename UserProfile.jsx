import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import LogoBox from "../components/LogoBox";
import ProfileHeader from "../components/ProfileHeader";
import ProfileTabs from "../components/ProfileTabs";
import ProfileBasic from "../components/ProfileBasic";
import ProfileEducation from "../components/ProfileEducation";
import ProfileExperience from "../components/ProfileExperience";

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

export default function UserProfile() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const users = getStoredUsers();
    const target = users.find(u => String(u.id) === String(id));
    setUser(target || null);
  }, [id]);

  return (
    <div style={{ background: "#f7f7fa", minHeight: "100vh" }}>
      <Navbar />
      <div className="container" style={{ paddingTop: "32px" }}>
        <LogoBox />
        {!user ? (
          <div className="text-danger text-center my-5 fs-4">User not found.</div>
        ) : (
          <>
            <ProfileHeader user={user} />
            <ProfileTabs activeTab={activeTab} setActiveTab={setActiveTab} />
            <div>
              {activeTab === 0 && <ProfileBasic user={user} />}
              {activeTab === 1 && <ProfileEducation user={user} />}
              {activeTab === 2 && <ProfileExperience user={user} />}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
