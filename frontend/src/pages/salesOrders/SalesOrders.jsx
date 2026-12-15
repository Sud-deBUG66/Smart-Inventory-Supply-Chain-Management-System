import React, { useEffect, useState } from "react";
import "./salesOrders.css";
import { useTheme } from "@mui/material";
import {
  Add,
  Search,
  ShoppingBagOutlined,
  CurrencyRupeeOutlined,
  PendingActionsOutlined,
  CheckCircleOutlined,
  Close,
} from "@mui/icons-material";
import API from "../../api/axios";

function SalesOrders() {
  const theme = useTheme();

  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    customer: "",
    items: "",
    total: "",
    payment: "Pending",
  });

  const fetchSalesOrders = async () => {
    try {
      const response = await API.get("/sales-orders", {
        params: { business_id: 1 },
      });

      const formattedOrders = response.data.salesOrders.map((order) => ({
        id: order.sales_order_id,
        orderId: order.order_number,
        customer: order.customer_name,
        orderDate: new Date(
          `${String(order.order_date).slice(0, 10)}T00:00:00`
        ).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        items: Number(order.item_count),
        total: Number(order.total_amount),
        payment: order.payment_status,
        status: order.status,
      }));

      setOrders(formattedOrders);
    } catch (error) {
      console.error("Fetch Sales Orders Error:", error);
      alert("Failed to load sales orders.");
    }
  };

  useEffect(() => {
    fetchSalesOrders();
  }, []);

  const totalSales = orders
    .filter((order) => order.payment === "Paid")
    .reduce((total, order) => total + order.total, 0);

  const pendingOrders = orders.filter(
    (order) => order.status === "Processing"
  ).length;

  const completedOrders = orders.filter(
    (order) => order.status === "Completed"
  ).length;

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderId.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase());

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
        customer_name: formData.customer.trim(),
        item_count: Number(formData.items),
        total_amount: Number(formData.total),
        payment_status: formData.payment,
      };

      const response = await API.post("/sales-orders", orderData);

      alert(response.data.message);

      await fetchSalesOrders();

      setFormData({
        customer: "",
        items: "",
        total: "",
        payment: "Pending",
      });

      setShowModal(false);
    } catch (error) {
      console.error("Create Sales Order Error:", error);

      alert(error.response?.data?.message || "Failed to create sales order.");
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      const response = await API.put(`/sales-orders/${id}/status`, {
        business_id: 1,
        status,
      });

      await fetchSalesOrders();

      alert(response.data.message);
    } catch (error) {
      console.error("Update Sales Order Status Error:", error);

      alert(error.response?.data?.message || "Failed to update order status.");
    }
  };

  const handlePaymentChange = async (id, payment) => {
    try {
      const response = await API.put(`/sales-orders/${id}/payment`, {
        business_id: 1,
        payment_status: payment,
      });

      await fetchSalesOrders();

      alert(response.data.message);
    } catch (error) {
      console.error("Update Payment Status Error:", error);

      alert(
        error.response?.data?.message || "Failed to update payment status."
      );
    }
  };

  return (
    <div className={`salesOrders ${theme.palette.mode}`}>
      <div className="salesOrdersHeader">
        <div>
          <h1>Sales & Orders</h1>
          <p>Manage customer orders and track sales performance</p>
        </div>

        <button
          className="createSalesButton"
          onClick={() => setShowModal(true)}
        >
          <Add />
          Create Sales Order
        </button>
      </div>

      <div className="salesStats">
        <div className="salesStatCard">
          <div className="salesStatIcon revenue">
            <CurrencyRupeeOutlined />
          </div>
          <div>
            <span>Total Paid Sales</span>
            <h2>₹{totalSales.toLocaleString("en-IN")}</h2>
          </div>
        </div>

        <div className="salesStatCard">
          <div className="salesStatIcon orders">
            <ShoppingBagOutlined />
          </div>
          <div>
            <span>Total Orders</span>
            <h2>{orders.length}</h2>
          </div>
        </div>

        <div className="salesStatCard">
          <div className="salesStatIcon pending">
            <PendingActionsOutlined />
          </div>
          <div>
            <span>Processing Orders</span>
            <h2>{pendingOrders}</h2>
          </div>
        </div>

        <div className="salesStatCard">
          <div className="salesStatIcon completed">
            <CheckCircleOutlined />
          </div>
          <div>
            <span>Completed Orders</span>
            <h2>{completedOrders}</h2>
          </div>
        </div>
      </div>

      <div className="salesOrderListCard">
        <div className="salesOrderListHeader">
          <div>
            <h2>All Sales Orders</h2>
            <p>View and manage customer transactions</p>
          </div>

          <div className="salesOrderFilters">
            <div className="salesOrderSearch">
              <Search />
              <input
                type="text"
                placeholder="Search order or customer..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="All">All Status</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="salesOrderTableWrapper">
          <table className="salesOrderTable">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Order Date</th>
                <th>Items</th>
                <th>Total Amount</th>
                <th>Payment</th>
                <th>Order Status</th>
                <th>Update Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="salesOrderId">{order.orderId}</td>
                    <td className="salesCustomer">{order.customer}</td>
                    <td>{order.orderDate}</td>
                    <td>{order.items}</td>
                    <td className="salesAmount">
                      ₹{order.total.toLocaleString("en-IN")}
                    </td>

                    <td>
                      <select
                        className={`paymentSelect ${order.payment.toLowerCase()}`}
                        value={order.payment}
                        onChange={(e) =>
                          handlePaymentChange(order.id, e.target.value)
                        }
                      >
                        <option value="Paid">Paid</option>
                        <option value="Pending">Pending</option>
                        <option value="Failed">Failed</option>
                      </select>
                    </td>

                    <td>
                      <span
                        className={`salesStatus ${order.status.toLowerCase()}`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td>
                      <select
                        className="salesStatusSelect"
                        value={order.status}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value)
                        }
                      >
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="emptySalesOrders">
                    No sales orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="salesModalOverlay" onClick={() => setShowModal(false)}>
          <div className="salesModal" onClick={(e) => e.stopPropagation()}>
            <div className="salesModalHeader">
              <div>
                <h2>Create Sales Order</h2>
                <p>Enter customer order details</p>
              </div>

              <button
                type="button"
                className="closeSalesModal"
                onClick={() => setShowModal(false)}
                aria-label="Close"
              >
                <Close />
              </button>
            </div>

            <form onSubmit={handleCreateOrder}>
              <div className="salesFormItem">
                <label>Customer Name</label>
                <input
                  type="text"
                  name="customer"
                  placeholder="Enter customer name"
                  value={formData.customer}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="salesFormGrid">
                <div className="salesFormItem">
                  <label>Number of Items</label>
                  <input
                    type="number"
                    name="items"
                    min="1"
                    placeholder="Enter quantity"
                    value={formData.items}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="salesFormItem">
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

              <div className="salesFormItem">
                <label>Payment Status</label>
                <select
                  name="payment"
                  value={formData.payment}
                  onChange={handleChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="Paid">Paid</option>
                </select>
              </div>

              <div className="salesModalActions">
                <button
                  type="button"
                  className="cancelSalesButton"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="saveSalesButton">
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

export default SalesOrders;
