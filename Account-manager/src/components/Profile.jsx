import React, { useState } from "react";

function Profile() {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const [name, setName] = useState(user.name);

  const updateProfile = () => {
    const updatedUser = { ...user, name };
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));
    localStorage.setItem("registeredUser", JSON.stringify(updatedUser));
    alert("Profile updated");
  };

  return (
    <div className="col-md-6 mx-auto card p-4 shadow">
      <h3 className="text-center">My Profile</h3>
      <p><strong>Email:</strong> {user.email}</p>
      <input className="form-control mb-3" value={name} onChange={(e) => setName(e.target.value)} />
      <button className="btn btn-warning w-100" onClick={updateProfile}>
        Update Profile
      </button>
    </div>
  );
}

export default Profile;
