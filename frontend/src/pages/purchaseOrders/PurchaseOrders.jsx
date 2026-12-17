import React, { useEffect, useState } from "react";
import "./purchaseOrders.css";
import { useTheme } from "@mui/material";
import API from "../../api/axios";

import {
  Add,
  Search,
  ShoppingCartOutlined,
  PendingActionsOutlined,
  CheckCircleOutlined,
  LocalShippingOutlined,
  Close,
  DeleteOutline,
} from "@mui/icons-material";

const BUSINESS_ID = 1;

const PurchaseOrders = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const [orders, setOrders] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    supplierId: "",
    expectedDate: "",
    items: [
      {
        productId: "",
        quantity: 1,
        unitPrice: "",
      },
    ],
  });

  // Fetch purchase orders
  const fetchPurchaseOrders = async () => {
    try {
      const response = await API.get("/purchase-orders", {
        params: { business_id: BUSINESS_ID },
      });

      const data = response.data.orders || response.data.purchaseOrders || [];

      setOrders(
        data.map((order) => ({
          id: order.purchase_order_id,
          orderNumber: order.order_number,
          supplier:
            order.supplier_company || order.supplier_name || "Unknown Supplier",
          orderDate: order.order_date,
          expectedDate: order.expected_date,
          itemCount: order.item_count,
          totalAmount: Number(order.total_amount || 0),
          status: order.status,
        }))
      );
    } catch (error) {
      console.error("Error fetching purchase orders:", error);
    }
  };

  // Fetch active suppliers
  const fetchSuppliers = async () => {
    try {
      const response = await API.get("/suppliers", {
        params: { business_id: BUSINESS_ID },
      });

      const data = response.data.suppliers || [];

      setSuppliers(data.filter((supplier) => supplier.status === "Active"));
    } catch (error) {
      console.error("Error fetching suppliers:", error);
    }
  };

  // Fetch products
  const fetchProducts = async () => {
    try {
      const response = await API.get("/products", {
        params: { business_id: BUSINESS_ID },
      });

      const data = response.data.products || [];

      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  // Load all page data
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);

      await Promise.all([
        fetchPurchaseOrders(),
        fetchSuppliers(),
        fetchProducts(),
      ]);

      setLoading(false);
    };

    loadData();
  }, []);

  // Statistics
  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const approvedOrders = orders.filter(
    (order) => order.status === "Approved"
  ).length;

  const receivedOrders = orders.filter(
    (order) => order.status === "Received"
  ).length;

  // Search and filter
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      String(order.orderNumber || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      String(order.supplier || "")
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter = filter === "All" || order.status === filter;

    return matchesSearch && matchesFilter;
  });

  // Update supplier/date fields
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add a product row
  const handleAddItem = () => {
    setFormData((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          productId: "",
          quantity: 1,
          unitPrice: "",
        },
      ],
    }));
  };

  // Remove a product row
  const handleRemoveItem = (index) => {
    if (formData.items.length === 1) {
      alert("At least one product is required.");
      return;
    }

    setFormData((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }));
  };

  // Update a product row
  const handleItemChange = (index, field, value) => {
    setFormData((prev) => {
      const updatedItems = [...prev.items];

      updatedItems[index] = {
        ...updatedItems[index],
        [field]: value,
      };

      // Set default purchase price when product is selected
      if (field === "productId") {
        const selectedProduct = products.find(
          (product) => String(product.product_id) === String(value)
        );

        updatedItems[index].unitPrice = selectedProduct
          ? Number(selectedProduct.purchase_price || 0)
          : "";
      }

      return {
        ...prev,
        items: updatedItems,
      };
    });
  };

  // Calculate total quantity
  const totalQuantity = formData.items.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  );

  // Calculate total amount
  const totalAmount = formData.items.reduce(
    (total, item) =>
      total + Number(item.quantity || 0) * Number(item.unitPrice || 0),
    0
  );

  // Reset form
  const resetForm = () => {
    setFormData({
      supplierId: "",
      expectedDate: "",
      items: [
        {
          productId: "",
          quantity: 1,
          unitPrice: "",
        },
      ],
    });
  };

  // Create purchase order
  const handleCreateOrder = async (e) => {
    e.preventDefault();

    if (!formData.supplierId) {
      alert("Please select a supplier.");
      return;
    }

    if (!formData.expectedDate) {
      alert("Please select an expected delivery date.");
      return;
    }

    if (formData.items.length === 0) {
      alert("Please add at least one product.");
      return;
    }

    const invalidItem = formData.items.some(
      (item) =>
        !item.productId ||
        Number(item.quantity) <= 0 ||
        item.unitPrice === "" ||
        Number(item.unitPrice) < 0
    );

    if (invalidItem) {
      alert("Please select valid products, quantities and prices.");
      return;
    }

    const payload = {
      business_id: BUSINESS_ID,
      supplier_id: Number(formData.supplierId),
      expected_date: formData.expectedDate,
      items: formData.items.map((item) => ({
        product_id: Number(item.productId),
        quantity: Number(item.quantity),
        unit_price: Number(item.unitPrice),
      })),
    };

    try {
      await API.post("/purchase-orders", payload);

      alert("Purchase order created successfully!");

      setShowModal(false);
      resetForm();

      await fetchPurchaseOrders();
    } catch (error) {
      console.error("Error creating purchase order:", error);

      alert(
        error.response?.data?.message || "Failed to create purchase order."
      );
    }
  };

  // Update purchase order status
  const handleStatusChange = async (id, status) => {
    try {
      await API.put(`/purchase-orders/${id}/status`, {
        business_id: BUSINESS_ID,
        status,
      });

      await fetchPurchaseOrders();
    } catch (error) {
      console.error("Error updating order status:", error);

      alert(
        error.response?.data?.message ||
          "Failed to update purchase order status."
      );
    }
  };

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <div className={`purchaseOrders ${isDark ? "dark" : "light"}`}>
      {/* Header */}
      <div className="purchaseOrdersHeader">
        <div>
          <h1>Purchase Orders</h1>
          <p>Manage supplier purchases and incoming stock.</p>
        </div>

        <button
          className="createOrderButton"
          onClick={() => setShowModal(true)}
        >
          <Add />
          Create Purchase Order
        </button>
      </div>

      {/* Statistics */}
      <div className="purchaseOrderStats">
        <div className="purchaseOrderStatCard">
          <div className="purchaseOrderStatIcon total">
            <ShoppingCartOutlined />
          </div>
          <div>
            <span>Total Orders</span>
            <h2>{totalOrders}</h2>
          </div>
        </div>

        <div className="purchaseOrderStatCard">
          <div className="purchaseOrderStatIcon pending">
            <PendingActionsOutlined />
          </div>
          <div>
            <span>Pending Orders</span>
            <h2>{pendingOrders}</h2>
          </div>
        </div>

        <div className="purchaseOrderStatCard">
          <div className="purchaseOrderStatIcon approved">
            <CheckCircleOutlined />
          </div>
          <div>
            <span>Approved Orders</span>
            <h2>{approvedOrders}</h2>
          </div>
        </div>

        <div className="purchaseOrderStatCard">
          <div className="purchaseOrderStatIcon received">
            <LocalShippingOutlined />
          </div>
          <div>
            <span>Received Orders</span>
            <h2>{receivedOrders}</h2>
          </div>
        </div>
      </div>

      {/* Purchase Order List */}
      <div className="purchaseOrderListCard">
        <div className="purchaseOrderListHeader">
          <div>
            <h2>All Purchase Orders</h2>
            <p>View and manage your purchase orders.</p>
          </div>

          <div className="purchaseOrderFilters">
            <div className="purchaseOrderSearch">
              <Search />
              <input
                type="text"
                placeholder="Search orders..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Received">Received</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="purchaseOrderTableWrapper">
          <table className="purchaseOrderTable">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Supplier</th>
                <th>Order Date</th>
                <th>Expected Date</th>
                <th>Items</th>
                <th>Total Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="emptyOrders">
                    Loading purchase orders...
                  </td>
                </tr>
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="7" className="emptyOrders">
                    No purchase orders found.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="orderIdCell">{order.orderNumber}</td>

                    <td className="supplierCell">{order.supplier}</td>

                    <td>
                      {order.orderDate
                        ? new Date(order.orderDate).toLocaleDateString("en-IN")
                        : "-"}
                    </td>

                    <td>
                      {order.expectedDate
                        ? new Date(order.expectedDate).toLocaleDateString(
                            "en-IN"
                          )
                        : "-"}
                    </td>

                    <td>{order.itemCount}</td>

                    <td className="orderAmount">
                      {formatCurrency(order.totalAmount)}
                    </td>

                    <td>
                      <select
                        className="orderStatusSelect"
                        value={order.status}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value)
                        }
                        disabled={
                          order.status === "Received" ||
                          order.status === "Cancelled"
                        }
                      >
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Received">Received</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Purchase Order Modal */}
      {showModal && (
        <div
          className="purchaseOrderModalOverlay"
          onClick={() => {
            setShowModal(false);
            resetForm();
          }}
        >
          <div
            className="purchaseOrderModal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="purchaseOrderModalHeader">
              <div>
                <h2>Create Purchase Order</h2>
                <p>Add supplier and product details.</p>
              </div>

              <button
                type="button"
                className="closeOrderModal"
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
              >
                <Close />
              </button>
            </div>

            <form onSubmit={handleCreateOrder}>
              {/* Supplier */}
              <div className="purchaseOrderFormItem">
                <label>Supplier</label>

                <select
                  name="supplierId"
                  value={formData.supplierId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Supplier</option>

                  {suppliers.map((supplier) => (
                    <option
                      key={supplier.supplier_id}
                      value={supplier.supplier_id}
                    >
                      {supplier.company_name || supplier.supplier_name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Expected Date */}
              <div className="purchaseOrderFormItem">
                <label>Expected Delivery Date</label>

                <input
                  type="date"
                  name="expectedDate"
                  value={formData.expectedDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>

              {/* Product Items */}
              <div className="purchaseOrderItemsSection">
                <div className="purchaseOrderItemsHeader">
                  <h3>Products</h3>

                  <button
                    type="button"
                    className="addPurchaseItemButton"
                    onClick={handleAddItem}
                  >
                    <Add fontSize="small" />
                    Add Product
                  </button>
                </div>

                {formData.items.map((item, index) => (
                  <div className="purchaseOrderProductRow" key={index}>
                    <div className="purchaseOrderFormItem">
                      <label>Product</label>

                      <select
                        value={item.productId}
                        onChange={(e) =>
                          handleItemChange(index, "productId", e.target.value)
                        }
                        required
                      >
                        <option value="">Select Product</option>

                        {products.map((product) => (
                          <option
                            key={product.product_id}
                            value={product.product_id}
                          >
                            {product.product_name} ({product.sku})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="purchaseOrderFormItem">
                      <label>Quantity</label>

                      <input
                        type="number"
                        min="1"
                        step="1"
                        value={item.quantity}
                        onChange={(e) =>
                          handleItemChange(index, "quantity", e.target.value)
                        }
                        required
                      />
                    </div>

                    <div className="purchaseOrderFormItem">
                      <label>Unit Price (₹)</label>

                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={item.unitPrice}
                        onChange={(e) =>
                          handleItemChange(index, "unitPrice", e.target.value)
                        }
                        required
                      />
                    </div>

                    <button
                      type="button"
                      className="removePurchaseItemButton"
                      title="Remove product"
                      onClick={() => handleRemoveItem(index)}
                    >
                      <DeleteOutline />
                    </button>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="purchaseOrderTotal">
                <div>
                  <span>Total Quantity: </span>
                  {totalQuantity}
                </div>

                <div>
                  <span>Total Amount: </span>
                  <strong>{formatCurrency(totalAmount)}</strong>
                </div>
              </div>

              {/* Actions */}
              <div className="purchaseOrderModalActions">
                <button
                  type="button"
                  className="cancelOrderButton"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                >
                  Cancel
                </button>

                <button type="submit" className="saveOrderButton">
                  Create Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PurchaseOrders;
