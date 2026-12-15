import React, { useEffect, useState } from "react";
import "./userList.css";
import { DataGrid } from "@mui/x-data-grid";
import { Link } from "react-router-dom";
import { DeleteOutlined, EditOutlined } from "@mui/icons-material";
import { Box, Button, IconButton, Avatar, useTheme } from "@mui/material";
import API from "../../api/axios";
function UserList() {
  const theme = useTheme();

  const [data, setData] = useState([]);

  const fetchUsers = async () => {
    try {
      const response = await API.get("/users", {
        params: { business_id: 1 },
      });

      const formattedUsers = response.data.users.map((user) => ({
        id: user.user_id,
        username: user.full_name,
        email: user.email,
        status: user.is_active ? "Active" : "Inactive",
        role: user.role_name,
        phone: user.phone || "-",
        address: user.address || "-",
        gender: user.gender || "-",
        avatar: "",
      }));

      setData(formattedUsers);
    } catch (error) {
      console.error("Fetch Users Error:", error);
      alert("Failed to load users.");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to deactivate this user?"
    );

    if (!confirmDelete) return;

    try {
      const response = await API.delete(`/users/${id}`, {
        params: { business_id: 1 },
      });

      alert(response.data.message);

      await fetchUsers();
    } catch (error) {
      console.error("Delete User Error:", error);
      alert(error.response?.data?.message || "Failed to deactivate user.");
    }
  };

  const columns = [
    {
      field: "id",
      headerName: "ID",
      width: 90,
    },

    {
      field: "user",
      headerName: "User",
      flex: 1,
      minWidth: 180,

      renderCell: (params) => (
        <Box className="userListUser">
          <Avatar
            sx={{
              width: 32,
              height: 32,
              fontSize: 14,
              bgcolor: theme.palette.primary.main,
            }}
          >
            {params.row.username?.charAt(0).toUpperCase()}
          </Avatar>
          <span>{params.row.username}</span>
        </Box>
      ),
    },

    {
      field: "email",
      headerName: "Email",
      flex: 1,
      minWidth: 180,
    },

    {
      field: "phone",
      headerName: "Phone Number",
      width: 150,
    },
    
    {
      field: "address",
      headerName: "Address",
      width: 180,
    },

    {
      field: "gender",
      headerName: "Gender",
      width: 110,
    },

    {
      field: "status",
      headerName: "Status",
      flex: 0.8,
      minWidth: 130,

      renderCell: (params) => (
        <span
          className={`userStatus ${
            params.value?.toLowerCase() === "active" ? "active" : "inactive"
          }`}
        >
          {params.value}
        </span>
      ),
    },

    {
      field: "role",
      headerName: "Role",
      flex: 1,
      minWidth: 170,
    },

    {
      field: "action",
      headerName: "Action",
      width: 130,
      sortable: false,
      filterable: false,

      renderCell: (params) => (
        <Box className="userListActions">
          <IconButton
            component={Link}
            to={`/user/${params.row.id}`}
            size="small"
            sx={{
              color: theme.palette.primary.main,
            }}
          >
            <EditOutlined fontSize="small" />
          </IconButton>

          <IconButton
            size="small"
            onClick={() => handleDelete(params.row.id)}
            sx={{
              color: theme.palette.error.main,
            }}
          >
            <DeleteOutlined fontSize="small" />
          </IconButton>
        </Box>
      ),
    },
  ];

  return (
    <div className="userList">
      <div className="userListHeader">
        <h2>Users</h2>

        <Button
          component={Link}
          to="/newUser"
          variant="contained"
          color="primary"
        >
          Add New User
        </Button>
      </div>

      <DataGrid
        rows={data}
        columns={columns}
        autoHeight
        rowHeight={48}
        columnHeaderHeight={48}
        disableRowSelectionOnClick
        initialState={{
          pagination: {
            paginationModel: { pageSize: 8, page: 0 },
          },
        }}
        pageSizeOptions={[8, 10, 15, 20]}
        checkboxSelection
        sx={{
          border: `1px solid ${theme.palette.divider}`,
          borderRadius: "12px",
          backgroundColor: theme.palette.background.paper,
          color: theme.palette.text.primary,

          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: theme.palette.background.paper,
            color: theme.palette.text.primary,
            borderBottom: `1px solid ${theme.palette.divider}`,
          },

          "& .MuiDataGrid-columnHeaderTitle": {
            fontWeight: 700,
          },

          "& .MuiDataGrid-cell": {
            borderBottom: `1px solid ${theme.palette.divider}`,
          },

          "& .MuiDataGrid-row:hover": {
            backgroundColor: theme.palette.action.hover,
          },

          "& .MuiDataGrid-footerContainer": {
            borderTop: `1px solid ${theme.palette.divider}`,
          },

          "& .MuiDataGrid-selectedRowCount": {
            color: theme.palette.text.secondary,
          },

          "& .MuiCheckbox-root": {
            color: theme.palette.text.secondary,
          },

          "& .MuiTablePagination-root": {
            color: theme.palette.text.secondary,
          },

          "& .MuiDataGrid-overlay": {
            backgroundColor: theme.palette.background.paper,
          },
        }}
      />
    </div>
  );
}

export default UserList;
