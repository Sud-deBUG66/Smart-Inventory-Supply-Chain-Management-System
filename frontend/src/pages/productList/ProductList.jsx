import React, { useEffect, useMemo, useState } from "react";
import "./productList.css";

import { DataGrid } from "@mui/x-data-grid";
import {
  Box,
  Button,
  Card,
  Typography,
  TextField,
  MenuItem,
  IconButton,
  Chip,
  useTheme,
} from "@mui/material";

import {
  Inventory2Outlined,
  CheckCircleOutlined,
  WarningAmberOutlined,
  RemoveShoppingCartOutlined,
  AddBoxOutlined,
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@mui/icons-material";

import { Link } from "react-router-dom";
import API from "../../api/axios";

function ProductList() {
  const theme = useTheme();

  const [products, setProducts] = useState([]);
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [stockFilter, setStockFilter] = useState("All Stock");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const [productResponse, stockResponse] = await Promise.all([
        API.get("/products", {
          params: { business_id: 1 },
        }),
        API.get("/stocks", {
          params: { business_id: 1 },
        }),
      ]);

      const productData =
        productResponse.data.data ??
        productResponse.data.products ??
        productResponse.data.rows ??
        productResponse.data;

      const stockData = stockResponse.data.stocks;

      if (!Array.isArray(productData) || !Array.isArray(stockData)) {
        throw new Error("Invalid products or stocks API response.");
      }

      setProducts(productData);
      setStocks(stockData);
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

  // Match stock with each product
  const productRows = useMemo(() => {
    return products.map((product) => {
      const stock = stocks.find(
        (item) => Number(item.product_id) === Number(product.product_id)
      );

      const quantity = Number(stock?.quantity ?? 0);
      const minimum = Number(stock?.min_stock_level ?? 0);

      let stockStatus = "In Stock";

      if (quantity === 0) {
        stockStatus = "Out of Stock";
      } else if (quantity <= minimum) {
        stockStatus = "Low Stock";
      }

      return {
        id: product.product_id,
        name: product.product_name,
        img: product.image_url,
        sku: product.sku || "—",
        category: product.category_name || product.category || "Uncategorized",
        stock: quantity,
        minimum,
        stockStatus,
        purchasePrice: Number(product.purchase_price || 0),
        sellingPrice: Number(product.selling_price || 0),
        status: product.is_active ? "Active" : "Inactive",
      };
    });
  }, [products, stocks]);

  // Category options
  const categories = [
    "All Categories",
    ...new Set(productRows.map((item) => item.category)),
  ];

  // Filter products
  const filteredProducts = productRows.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.sku.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "All Categories" ||
      product.category === categoryFilter;

    const matchesStock =
      stockFilter === "All Stock" || product.stockStatus === stockFilter;

    return matchesSearch && matchesCategory && matchesStock;
  });

  // Summary counts
  const totalProducts = productRows.length;

  const inStock = productRows.filter(
    (item) => item.stockStatus === "In Stock"
  ).length;

  const lowStock = productRows.filter(
    (item) => item.stockStatus === "Low Stock"
  ).length;

  const outOfStock = productRows.filter(
    (item) => item.stockStatus === "Out of Stock"
  ).length;

  // Delete product
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/products/${id}`, {
        params: { business_id: 1 },
      });

      setProducts((previous) =>
        previous.filter((item) => item.product_id !== id)
      );
    } catch (err) {
      console.error("Delete Product Error:", err);
      alert(err.response?.data?.message || "Failed to delete product.");
    }
  };

  // Currency formatting
  const formatPrice = (price) =>
    `₹${Number(price).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  // Table columns
  const columns = [
    {
      field: "name",
      headerName: "Product",
      flex: 1.3,
      minWidth: 180,
      renderCell: (params) => (
        <Typography fontWeight={600} fontSize="0.875rem">
          {params.value}
        </Typography>
      ),
    },
    {
      field: "sku",
      headerName: "SKU",
      flex: 0.8,
      minWidth: 110,
    },
    {
      field: "category",
      headerName: "Category",
      flex: 1,
      minWidth: 130,
    },
    {
      field: "stock",
      headerName: "Stock",
      flex: 0.8,
      minWidth: 110,
      renderCell: (params) => (
        <Chip
          label={`${params.value} units`}
          size="small"
          variant="outlined"
          color={
            params.row.stockStatus === "Out of Stock"
              ? "error"
              : params.row.stockStatus === "Low Stock"
              ? "warning"
              : "success"
          }
        />
      ),
    },
    {
      field: "purchasePrice",
      headerName: "Purchase Price",
      flex: 1,
      minWidth: 140,
      valueFormatter: (value) => formatPrice(value),
    },
    {
      field: "sellingPrice",
      headerName: "Selling Price",
      flex: 1,
      minWidth: 140,
      valueFormatter: (value) => formatPrice(value),
    },
    {
      field: "status",
      headerName: "Status",
      flex: 0.7,
      minWidth: 100,
      renderCell: (params) => (
        <Chip
          label={params.value}
          size="small"
          color={params.value === "Active" ? "success" : "error"}
        />
      ),
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 110,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Box display="flex" alignItems="center" gap={1}>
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

  // Summary card component
  const summaryCards = [
    {
      title: "Total Products",
      value: totalProducts,
      icon: <Inventory2Outlined />,
      color: "#3B82F6",
      background: "rgba(59,130,246,0.10)",
    },
    {
      title: "In Stock",
      value: inStock,
      icon: <CheckCircleOutlined />,
      color: "#10B981",
      background: "rgba(16,185,129,0.10)",
    },
    {
      title: "Low Stock",
      value: lowStock,
      icon: <WarningAmberOutlined />,
      color: "#F59E0B",
      background: "rgba(245,158,11,0.12)",
    },
    {
      title: "Out of Stock",
      value: outOfStock,
      icon: <RemoveShoppingCartOutlined />,
      color: "#EF4444",
      background: "rgba(239,68,68,0.10)",
    },
  ];

  return (
    <Box className="productList">
      {/* Page Header */}
      <Box className="productListHeader">
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Products
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Manage your inventory products and stock levels.
          </Typography>
        </Box>

        <Button
          component={Link}
          to="/newProduct"
          variant="contained"
          startIcon={<AddBoxOutlined />}
          sx={{ borderRadius: 2, textTransform: "none" }}
        >
          Add New Product
        </Button>
      </Box>

      {/* Error Message */}
      {error && (
        <Typography color="error" mb={2}>
          {error}
        </Typography>
      )}

      {/* Summary Cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: 2.5,
          mb: 3,
        }}
      >
        {summaryCards.map((card) => (
          <Card
            key={card.title}
            sx={{
              p: 2.2,
              borderRadius: 3,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              border: `1px solid ${theme.palette.divider}`,
              boxShadow: "0 3px 12px rgba(0,0,0,0.04)",
            }}
          >
            <Box>
              <Typography variant="body2" color="text.secondary">
                {card.title}
              </Typography>

              <Typography variant="h5" fontWeight={700} mt={0.5}>
                {card.value}
              </Typography>
            </Box>

            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: card.color,
                backgroundColor: card.background,
                "& svg": { fontSize: 25 },
              }}
            >
              {card.icon}
            </Box>
          </Card>
        ))}
      </Box>

      {/* Product Table */}
      <Card
        sx={{
          p: 2,
          borderRadius: 3,
          border: `1px solid ${theme.palette.divider}`,
          boxShadow: "0 3px 12px rgba(0,0,0,0.04)",
        }}
      >
        <Box mb={2}>
          <Typography variant="h6" fontWeight={700}>
            Product List
          </Typography>

          <Typography variant="body2" color="text.secondary">
            {filteredProducts.length} products found
          </Typography>
        </Box>

        {/* Search and Filters */}
        <Box
          sx={{
            display: "flex",
            gap: 1.5,
            flexWrap: "wrap",
            mb: 2,
          }}
        >
          <TextField
            size="small"
            placeholder="Search name or SKU"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <SearchOutlined sx={{ mr: 1, color: "text.secondary" }} />
              ),
            }}
            sx={{ minWidth: 210 }}
          />

          <TextField
            select
            size="small"
            label="Category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            sx={{ minWidth: 160 }}
          >
            {categories.map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            size="small"
            label="Stock Status"
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}
            sx={{ minWidth: 160 }}
          >
            {["All Stock", "In Stock", "Low Stock", "Out of Stock"].map(
              (status) => (
                <MenuItem key={status} value={status}>
                  {status}
                </MenuItem>
              )
            )}
          </TextField>
        </Box>

        {/* Data Grid */}
        <Box sx={{ width: "100%" }}>
          <DataGrid
            rows={filteredProducts}
            columns={columns}
            loading={loading}
            autoHeight
            rowHeight={62}
            columnHeaderHeight={52}
            disableRowSelectionOnClick
            pageSizeOptions={[8, 10, 15, 20]}
            initialState={{
              pagination: {
                paginationModel: { pageSize: 8, page: 0 },
              },
            }}
            sx={{
              border: "none",
              color: theme.palette.text.primary,

              "& .MuiDataGrid-columnHeaders": {
                backgroundColor: theme.palette.action.hover,
                fontWeight: 700,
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

              "& .MuiTablePagination-root": {
                color: theme.palette.text.secondary,
              },

              "& .MuiDataGrid-overlay": {
                backgroundColor: theme.palette.background.paper,
              },
            }}
          />
        </Box>
      </Card>
    </Box>
  );
}

export default ProductList;
