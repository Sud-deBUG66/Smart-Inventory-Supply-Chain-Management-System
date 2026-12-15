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
} from "@mui/icons-material";

function PurchaseOrders() {
  const theme = useTheme();

  const [orders, setOrders] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    supplierId: "",
    expectedDate: "",
    items: "",
    total: "",
  });

  const fetchPurchaseOrders = async () => {
    try {
      const response = await API.get("/purchase-orders", {
        params: { business_id: 1 },
      });

      const formattedOrders = response.data.purchaseOrders.map((order) => ({
        id: order.purchase_order_id,
        orderId: order.order_number,
        supplierId: order.supplier_id,
        supplier: order.supplier_name,
        orderDate: new Date(
          `${String(order.order_date).slice(0, 10)}T00:00:00`
        ).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        expectedDate: new Date(
          `${String(order.expected_date).slice(0, 10)}T00:00:00`
        ).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        items: Number(order.item_count),
        total: Number(order.total_amount),
        status: order.status,
      }));

      setOrders(formattedOrders);
    } catch (error) {
      console.error("Fetch Purchase Orders Error:", error);
      alert("Failed to load purchase orders.");
    }
  };

  const fetchSuppliers = async () => {
    try {
      const response = await API.get("/suppliers", {
        params: { business_id: 1 },
      });

      const activeSuppliers = response.data.suppliers.filter(
        (supplier) => supplier.status === "Active"
      );

      setSuppliers(activeSuppliers);
    } catch (error) {
      console.error("Fetch Suppliers Error:", error);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);

      await Promise.all([fetchPurchaseOrders(), fetchSuppliers()]);

      setLoading(false);
    };

    loadData();
  }, []);

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const approvedOrders = orders.filter(
    (order) => order.status === "Approved"
  ).length;

  const receivedOrders = orders.filter(
    (order) => order.status === "Received"
  ).length;

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderId.toLowerCase().includes(search.toLowerCase()) ||
      order.supplier.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || order.status === filter;

    return matchesSearch && matchesFilter;
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCreateOrder = async (e) => {
    e.preventDefault();

    try {
      const orderData = {
        business_id: 1,
        supplier_id: Number(formData.supplierId),
        expected_date: formData.expectedDate,
        item_count: Number(formData.items),
        total_amount: Number(formData.total),
      };

      const response = await API.post("/purchase-orders", orderData);

      alert(response.data.message);

      await fetchPurchaseOrders();

      setFormData({
        supplierId: "",
        expectedDate: "",
        items: "",
        total: "",
      });

      setShowModal(false);
    } catch (error) {
      console.error("Create Purchase Order Error:", error);

      alert(
        error.response?.data?.message || "Failed to create purchase order."
      );
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await API.put(`/purchase-orders/${id}/status`, {
        business_id: 1,
        status,
      });

      await fetchPurchaseOrders();

      alert("Purchase order status updated successfully!");
    } catch (error) {
      console.error("Update Purchase Order Status Error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to update purchase order status."
      );
    }
  };

  return (
    <div className={`purchaseOrders ${theme.palette.mode}`}>
      <div className="purchaseOrdersHeader">
        <div>
          <h1>Purchase Orders</h1>
          <p>Manage and track orders from your suppliers</p>
        </div>

        <button
          className="createOrderButton"
          onClick={() => setShowModal(true)}
        >
          <Add />
          Create Purchase Order
        </button>
      </div>

      {/* Summary Cards */}
      <div className="purchaseOrderStats">
        <div className="purchaseOrderStatCard">
          <div className="purchaseOrderStatIcon total">
            <ShoppingCartOutlined />
          </div>
          <div>
            <span>Total Orders</span>
            <h2>{orders.length}</h2>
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

      <div className="purchaseOrderListCard">
        <div className="purchaseOrderListHeader">
          <div>
            <h2>All Purchase Orders</h2>
            <p>View and manage your supplier orders</p>
          </div>

          <div className="purchaseOrderFilters">
            <div className="purchaseOrderSearch">
              <Search />
              <input
                type="text"
                placeholder="Search order or supplier..."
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
                <th>Update Status</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" className="emptyOrders">
                    Loading purchase orders...
                  </td>
                </tr>
              ) : filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="orderIdCell">{order.orderId}</td>
                    <td className="supplierCell">{order.supplier}</td>
                    <td>{order.orderDate}</td>
                    <td>{order.expectedDate}</td>
                    <td>{order.items}</td>
                    <td className="orderAmount">
                      ₹{order.total.toLocaleString("en-IN")}
                    </td>
                    <td>
                      <span
                        className={`orderStatus ${order.status.toLowerCase()}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <select
                        className="orderStatusSelect"
                        value={order.status}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value)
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
              ) : (
                <tr>
                  <td colSpan="8" className="emptyOrders">
                    No purchase orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div
          className="purchaseOrderModalOverlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="purchaseOrderModal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="purchaseOrderModalHeader">
              <div>
                <h2>Create Purchase Order</h2>
                <p>Enter the supplier and order details</p>
              </div>

              <button
                type="button"
                className="closeOrderModal"
                onClick={() => setShowModal(false)}
                aria-label="Close"
              >
                <Close />
              </button>
            </div>

            <form onSubmit={handleCreateOrder}>
              <div className="purchaseOrderFormItem">
                <label>Supplier Name</label>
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
                      {supplier.name} - {supplier.company}
                    </option>
                  ))}
                </select>
              </div>

              <div className="purchaseOrderFormItem">
                <label>Expected Delivery Date</label>
                <input
                  type="date"
                  name="expectedDate"
                  value={formData.expectedDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="purchaseOrderFormGrid">
                <div className="purchaseOrderFormItem">
                  <label>Number of Items</label>
                  <input
                    type="number"
                    name="items"
                    min="1"
                    placeholder="Enter items"
                    value={formData.items}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="purchaseOrderFormItem">
                  <label>Total Amount (₹)</label>
                  <input
                    type="number"
                    name="total"
                    min="0.01"
                    step="0.01"
                    placeholder="Enter amount"
                    value={formData.total}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="purchaseOrderModalActions">
                <button
                  type="button"
                  className="cancelOrderButton"
                  onClick={() => setShowModal(false)}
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
}

export default PurchaseOrders;
