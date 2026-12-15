
import pool from "../config/db.js";

// GET all sales orders
export const getSalesOrders = async (req, res) => {
    try {
        const { business_id } = req.query;

        if (!business_id) {
            return res.status(400).json({
                success: false,
                message: "Business ID is required"
            });
        }

        const result = await pool.query(
            `SELECT *
             FROM sales_orders
             WHERE business_id = $1
             ORDER BY created_at DESC`,
            [business_id]
        );

        res.status(200).json({
            success: true,
            salesOrders: result.rows
        });

    } catch (error) {
        console.error("Get Sales Orders Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch sales orders"
        });
    }
};

// CREATE sales order
export const createSalesOrder = async (req, res) => {
    try {
        const {
            business_id,
            customer_name,
            item_count,
            total_amount,
            payment_status
        } = req.body;

        if (
            !business_id ||
            !customer_name?.trim() ||
            !Number.isInteger(Number(item_count)) ||
            Number(item_count) <= 0 ||
            !Number.isFinite(Number(total_amount)) ||
            Number(total_amount) < 0 ||
            !["Paid", "Pending"].includes(payment_status)
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid business, customer, item count, amount and payment status are required"
            });
        }

        const orderNumber = `SO-${Date.now()}`;

        const result = await pool.query(
            `INSERT INTO sales_orders
             (business_id, order_number, customer_name, item_count,
              total_amount, payment_status)
             VALUES ($1, $2, $3, $4, $5, $6)
             RETURNING *`,
            [
                business_id,
                orderNumber,
                customer_name.trim(),
                Number(item_count),
                Number(total_amount),
                payment_status
            ]
        );

        res.status(201).json({
            success: true,
            message: "Sales order created successfully",
            salesOrder: result.rows[0]
        });

    } catch (error) {
        console.error("Create Sales Order Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to create sales order"
        });
    }
};

// UPDATE order status
export const updateSalesOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { business_id, status } = req.body;

        const validStatuses = [
            "Processing",
            "Shipped",
            "Completed",
            "Cancelled"
        ];

        if (!business_id || !validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Valid business ID and order status are required"
            });
        }

        const result = await pool.query(
            `UPDATE sales_orders
             SET status = $1, updated_at = CURRENT_TIMESTAMP
             WHERE sales_order_id = $2 AND business_id = $3
             RETURNING *`,
            [status, id, business_id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Sales order not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Order status updated successfully",
            salesOrder: result.rows[0]
        });

    } catch (error) {
        console.error("Update Order Status Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update order status"
        });
    }
};

// UPDATE payment status
export const updatePaymentStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { business_id, payment_status } = req.body;

        const validPayments = ["Paid", "Pending", "Failed"];

        if (!business_id || !validPayments.includes(payment_status)) {
            return res.status(400).json({
                success: false,
                message: "Valid business ID and payment status are required"
            });
        }

        const result = await pool.query(
            `UPDATE sales_orders
             SET payment_status = $1, updated_at = CURRENT_TIMESTAMP
             WHERE sales_order_id = $2 AND business_id = $3
             RETURNING *`,
            [payment_status, id, business_id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Sales order not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Payment status updated successfully",
            salesOrder: result.rows[0]
        });

    } catch (error) {
        console.error("Update Payment Status Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update payment status"
        });
    }
};
