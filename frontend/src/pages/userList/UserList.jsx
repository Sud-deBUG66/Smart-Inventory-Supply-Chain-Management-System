import React, { useState } from "react";
import "./userList.css";
import { DataGrid } from "@mui/x-data-grid";
import { userRows } from "../../dummyData";
import { Link } from "react-router-dom";
import { DeleteOutlined, EditOutlined } from "@mui/icons-material";
import { Box, Button, IconButton, useTheme } from "@mui/material";

function UserList() {
  const theme = useTheme();

  const [data, setData] = useState(userRows);

  const handleDelete = (id) => {
    setData((prev) => prev.filter((item) => item.id !== id));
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
          <img className="userListImg" src={params.row.avatar} alt="User" />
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
      field: "transaction",
      headerName: "Transaction Volume",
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
