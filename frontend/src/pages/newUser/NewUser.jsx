import React, { useEffect, useState } from "react";
import "./newUser.css";
import { useTheme } from "@mui/material";
import API from "../../api/axios";

function NewUser() {
  const theme = useTheme();

  const [roles, setRoles] = useState([]);

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    gender: "",
    role_id: "",
    is_active: "true",
  });

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await API.get("/users/roles");
        setRoles(response.data.roles);
      } catch (error) {
        console.error("Fetch Roles Error:", error);
        alert("Failed to load user roles.");
      }
    };

    fetchRoles();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.role_id) {
      alert("Please select a user role.");
      return;
    }

    try {
      const response = await API.post("/users", {
        business_id: 1,
        role_id: Number(formData.role_id),
        full_name: formData.full_name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        address: formData.address,
        gender: formData.gender,
        is_active: formData.is_active === "true",
      });

      alert(response.data.message);

      setFormData({
        full_name: "",
        email: "",
        password: "",
        phone: "",
        address: "",
        gender: "",
        role_id: "",
        is_active: "true",
      });
    } catch (error) {
      console.error("Create User Error:", error);

      alert(error.response?.data?.message || "Failed to create user.");
    }
  };

  return (
    <div className={`newUser ${theme.palette.mode}`}>
      <h1 className="newUserTitle">New User</h1>
      <form className="newUserForm" onSubmit={handleSubmit}>
        <div className="newUserItem">
          <label>Full Name</label>
          <input
            type="text"
            name="full_name"
            placeholder="John Smith"
            value={formData.full_name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="newUserItem">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="john@gmail.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="newUserItem">
          <label>Role</label>
          <select
            className="newUserSelect"
            name="role_id"
            value={formData.role_id}
            onChange={handleChange}
            required
          >
            <option value="">Select Role</option>

            {roles.map((role) => (
              <option key={role.role_id} value={role.role_id}>
                {role.role_name}
              </option>
            ))}
          </select>
        </div>
        <div className="newUserItem">
          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Minimum 8 characters"
            value={formData.password}
            onChange={handleChange}
            minLength={8}
            required
          />
        </div>
        <div className="newUserItem">
          <label>Phone</label>
          <input
            type="text"
            name="phone"
            placeholder="+91 9876543210"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>
        <div className="newUserItem">
          <label>Address</label>
          <input
            type="text"
            name="address"
            placeholder="Bangalore, India"
            value={formData.address || ""}
            onChange={handleChange}
          />
        </div>
        <div className="newUserItem">
          <label>Gender</label>
          <div className="newUserGender">
            {["Male", "Female", "Other"].map((item) => (
              <React.Fragment key={item}>
                <input
                  type="radio"
                  name="gender"
                  id={item.toLowerCase()}
                  value={item}
                  checked={formData.gender === item}
                  onChange={handleChange}
                />
                <label htmlFor={item.toLowerCase()}>{item}</label>
              </React.Fragment>
            ))}
          </div>
        </div>
        <div className="newUserItem">
          <label>Active</label>
          <select
            className="newUserSelect"
            name="is_active"
            value={formData.is_active ?? "true"}
            onChange={handleChange}
          >
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        </div>
        <div className="newUserButtonContainer">
          <button className="newUserButton">Create User</button>
        </div>
      </form>
    </div>
  );
}

export default NewUser;
