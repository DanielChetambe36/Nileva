import React, { useState } from "react";
import "./EditProfile.css";

function EditProfile() {
  const [formData, setFormData] = useState({
    firstName: "Daniel",
    lastName: "Chetambe",
    username: "danielc",
    email: "daniel@gmail.com",
    phone: "+254700000000",
    gender: "Male",
    dateOfBirth: "",
    location: "Nairobi",
    bio: "",
  });

  const [profileImage, setProfileImage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Updated Profile:", formData);

    alert("Profile Updated Successfully!");
  };

  return (
    <div className="edit-profile-container">

      <div className="edit-profile-card">

        <h1>Edit Profile</h1>

        {/* Profile Picture */}

        <div className="profile-image-section">

          <img
            src={
              profileImage ||
              "https://cdn-icons-png.flaticon.com/512/149/149071.png"
            }
            alt="profile"
          />

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />

        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-grid">

            <div>
              <label>First Name</label>

              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Last Name</label>

              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Username</label>

              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Email</label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Phone Number</label>

              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Gender</label>

              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label>Date of Birth</label>

              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Location</label>

              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="bio-section">

            <label>Bio</label>

            <textarea
              rows="4"
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              placeholder="Tell other TradePulse users about yourself..."
            />

          </div>

          <div className="action-buttons">

            <button type="submit">
              Save Changes
            </button>

            <button
              type="button"
              className="cancel-btn"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EditProfile;