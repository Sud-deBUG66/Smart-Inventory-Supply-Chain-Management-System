import React, { useEffect, useState } from "react";
import "./user.css";
import { useParams } from "react-router-dom";
import API from "../../api/axios";
import { Avatar, useTheme } from "@mui/material";
import {
  CalendarToday,
  MyLocation,
  MailOutlined,
  PermIdentity,
  PhoneAndroid,
  Publish,
} from "@mui/icons-material";

function User() {
  const theme = useTheme();

  const { userId } = useParams();
  const [roles, setRoles] = useState([]);

  const [userData, setUserData] = useState({
    full_name: "",
    email: "",
    phone: "",
    address: "",
    gender: "",
    role_id: "",
    is_active: true,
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
    const fetchUser = async () => {
      try {
        const response = await API.get("/users", {
          params: { business_id: 1 },
        });

        const selectedUser = response.data.users.find(
          (user) => user.user_id === Number(userId)
        );

        if (!selectedUser) {
          alert("User not found.");
          return;
        }

        setUserData({
          full_name: selectedUser.full_name || "",
          email: selectedUser.email || "",
          phone: selectedUser.phone || "",
          address: selectedUser.address || "",
          gender: selectedUser.gender || "",
          role_id: selectedUser.role_id || "",
          is_active: selectedUser.is_active,
        });
      } catch (error) {
        console.error("Fetch User Error:", error);
        alert("Failed to load user details.");
      }
    };
    fetchUser();
    fetchRoles();
  }, [userId]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUserData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await API.put(`/users/${userId}`, {
        business_id: 1,
        role_id: Number(userData.role_id),
        full_name: userData.full_name,
        email: userData.email,
        phone: userData.phone,
        address: userData.address,
        gender: userData.gender,
        is_active: userData.is_active,
      });

      alert(response.data.message);
    } catch (error) {
      console.error("Update User Error:", error);
      alert(error.response?.data?.message || "Failed to update user.");
    }
  };

  return (
    <div className={`user ${theme.palette.mode}`}>
      <div className="userTitleContainer">
        <h1 className="userTitle">Edit User</h1>
      </div>
      <div className="userContainer">
        <div className="userShow">
          <div className="userShowTop">
            <Avatar
              sx={{
                width: 150,
                height: 150,
                fontSize: 60,
                fontWeight: 600,
                bgcolor: theme.palette.primary.main,
                color: "#fff",
              }}
            >
              {userData.full_name?.charAt(0).toUpperCase() || "U"}
            </Avatar>
            <div className="userShowTopTitle">
              <span className="userShowUsername">Anna Becker</span>
              <span className="userShowUserTitle">Software Engineer</span>
            </div>
          </div>
          <div className="userShowBottom">
            <span className="userShowTitle">Account Details</span>
            <div className="userShowInfo">
              <PermIdentity className="userShowIcon" />
              <span className="userShowInfoTitle">annabeck99</span>
            </div>
            <div className="userShowInfo">
              <CalendarToday className="userShowIcon" />
              <span className="userShowInfoTitle">10.12.1999</span>
            </div>
            <span className="userShowTitle">Contact Details</span>
            <div className="userShowInfo">
              <PhoneAndroid className="userShowIcon" />
              <span className="userShowInfoTitle">+1 123 456 67</span>
            </div>
            <div className="userShowInfo">
              <MailOutlined className="userShowIcon" />
              <span className="userShowInfoTitle">annabeck99@gmail.com</span>
            </div>
            <div className="userShowInfo">
              <MyLocation className="userShowIcon" />
              <span className="userShowInfoTitle">New York | USA</span>
            </div>
          </div>
        </div>
        <div className="userUpdate">
          <span className="userUpdateTitle">Edit</span>
          <form onSubmit={handleSubmit} className="userUpdateForm">
            <div className="userUpdateLeft">
              <div className="userUpdateItem">
                <label>Full Name</label>
                <input
                  type="text"
                  name="full_name"
                  value={userData.full_name}
                  onChange={handleChange}
                />
              </div>
              <div className="userUpdateItem">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={userData.email}
                  onChange={handleChange}
                />
              </div>
              <div className="userUpdateItem">
                <label>Phone</label>
                <input
                  type="text"
                  name="phone"
                  value={userData.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="userUpdateItem">
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  value={userData.address}
                  onChange={handleChange}
                  placeholder="Enter address"
                />
              </div>
              <div className="userUpdateItem">
                <label>Gender</label>
                <select
                  name="gender"
                  value={userData.gender}
                  onChange={handleChange}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="userUpdateItem">
                <label>Role</label>
                <select
                  name="role_id"
                  value={userData.role_id}
                  onChange={handleChange}
                >
                  <option value="">Select Role</option>
                  {roles.map((role) => (
                    <option key={role.role_id} value={role.role_id}>
                      {role.role_name.replace("_", " ")}
                    </option>
                  ))}
                </select>
              </div>
              <div className="userUpdateItem">
                <label>Status</label>
                <select
                  name="is_active"
                  value={String(userData.is_active)}
                  onChange={(e) =>
                    setUserData((prev) => ({
                      ...prev,
                      is_active: e.target.value === "true",
                    }))
                  }
                >
                  <option value="true">Active</option>
                  <option value="false">Inactive</option>
                </select>
              </div>
            </div>
            <div className="userUpdateRight">
              <button type="submit" className="userUpdateButton">
                Update
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default User;
