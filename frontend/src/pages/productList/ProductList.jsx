import React, { useEffect, useState } from "react";
import "./productList.css";
import { DataGrid } from "@mui/x-data-grid";
import { DeleteOutlined, EditOutlined } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { Box, Button, IconButton, useTheme } from "@mui/material";
import API from "../../api/axios";

function ProductList() {
  const theme = useTheme();

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch products from backend
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/products", {
        params: {
          business_id: 1,
        },
      });

      const products =
        response.data.data ??
        response.data.products ??
        response.data.rows ??
        response.data;

      if (!Array.isArray(products)) {
        throw new Error("Unexpected products API response.");
      }

      const formattedProducts = products.map((product) => ({
        id: product.product_id,
        name: product.product_name,
        img: product.image_url,
        stock: "—",
        status: product.is_active ? "Active" : "Inactive",
        price: `₹${Number(product.selling_price).toFixed(2)}`,
      }));

      setData(formattedProducts);
    } catch (err) {
      console.error("Fetch Products Error:", err);
      setError(
        err.response?.data?.message || err.message || "Failed to load products."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Delete product
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/products/${id}`, {
        params: {
          business_id: 1,
        },
      });

      setData((previousData) => previousData.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Delete Product Error:", err);
      alert(err.response?.data?.message || "Failed to delete product.");
    }
  };

  const columns = [
    { field: "id", headerName: "ID", width: 100 },
    {
      field: "product",
      headerName: "Product",
      width: 220,
      renderCell: (params) => (
        <div className="productListProduct">
          {params.row.img ? (
            <img
              className="productListImg"
              src={params.row.img}
              alt={params.row.name}
            />
          ) : null}
          {params.row.name}
        </div>
      ),
    },
    {
      field: "stock",
      headerName: "Stock",
      flex: 1,
      minWidth: 150,
    },
    {
      field: "status",
      headerName: "Status",
      flex: 0.8,
      minWidth: 130,
      renderCell: (params) => (
        <span
          className={`productStatus ${
            params.value?.toLowerCase() === "active" ? "active" : "inactive"
          }`}
        >
          {params.value}
        </span>
      ),
    },
    {
      field: "price",
      headerName: "Price",
      flex: 1,
      minWidth: 150,
    },
    {
      field: "action",
      headerName: "Action",
      width: 130,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Box className="productListActions">
          <IconButton
            component={Link}
            to={`/product/${params.row.id}`}
            size="small"
            sx={{ color: theme.palette.primary.main }}
          >
            <EditOutlined fontSize="small" />
          </IconButton>

          <IconButton
            size="small"
            onClick={() => handleDelete(params.row.id)}
            sx={{ color: theme.palette.error.main }}
          >
            <DeleteOutlined fontSize="small" />
          </IconButton>
        </Box>
      ),
    },
  ];

  return (
    <div className="productList">
      <div className="productListHeader">
        <h2>Products</h2>

        <Button
          component={Link}
          to="/newProduct"
          variant="contained"
          color="primary"
        >
          Add New Product
        </Button>
      </div>

      {error && <p style={{ color: theme.palette.error.main }}>{error}</p>}

      <DataGrid
        rows={data}
        columns={columns}
        loading={loading}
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

export default ProductList;
