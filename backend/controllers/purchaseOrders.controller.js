import pool from "../config/db.js";

// GET all purchase orders
export const getPurchaseOrders = async (req, res) => {
    try {
        const { business_id } = req.query;

        if (!business_id) {
            return res.status(400).json({
                success: false,
                message: "Business ID is required"
            });
        }

        const result = await pool.query(
            `SELECT
                po.*,
                s.name AS supplier_name,
                s.company AS supplier_company
             FROM purchase_orders po
             JOIN suppliers s
                ON po.supplier_id = s.supplier_id
             WHERE po.business_id = $1
             ORDER BY po.created_at DESC`,
            [business_id]
        );

        res.status(200).json({
            success: true,
            count: result.rows.length,
            purchaseOrders: result.rows
        });

    } catch (error) {
        console.error("Get Purchase Orders Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch purchase orders"
        });
    }
};



export const createPurchaseOrder = async (req, res) => {
    const client = await pool.connect();

    try {
        const {
            business_id,
            supplier_id,
            expected_date,
            items
        } = req.body;

        if (
            !business_id ||
            !supplier_id ||
            !expected_date ||
            !Array.isArray(items) ||
            items.length === 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Supplier, expected date and products are required"
            });
        }

        let totalAmount = 0;
        let totalItems = 0;

        for (const item of items) {
            const quantity = Number(item.quantity);
            const unitPrice = Number(item.unit_price);

            if (
                !item.product_id ||
                !Number.isInteger(quantity) ||
                quantity <= 0 ||
                !Number.isFinite(unitPrice) ||
                unitPrice < 0
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid product, quantity or unit price"
                });
            }

            totalItems += quantity;
            totalAmount += quantity * unitPrice;
        }

        await client.query("BEGIN");

        const supplier = await client.query(
            `SELECT supplier_id
             FROM suppliers
             WHERE supplier_id = $1
               AND business_id = $2
               AND status = 'Active'`,
            [supplier_id, business_id]
        );

        if (supplier.rows.length === 0) {
            await client.query("ROLLBACK");

            return res.status(404).json({
                success: false,
                message: "Active supplier not found"
            });
        }

        // Verify every product belongs to this business
        for (const item of items) {
            const product = await client.query(
                `SELECT product_id
                 FROM products
                 WHERE product_id = $1
                   AND business_id = $2
                   AND is_active = TRUE`,
                [item.product_id, business_id]
            );

            if (product.rows.length === 0) {
                await client.query("ROLLBACK");

                return res.status(404).json({
                    success: false,
                    message: `Product ${item.product_id} not found`
                });
            }
        }

        const sequenceResult = await client.query(
            `SELECT nextval(
                pg_get_serial_sequence(
                    'purchase_orders',
                    'purchase_order_id'
                )
            ) AS id`
        );

        const id = sequenceResult.rows[0].id;
        const orderNumber = `PO-${String(id).padStart(3, "0")}`;

        const orderResult = await client.query(
            `INSERT INTO purchase_orders (
                purchase_order_id,
                business_id,
                supplier_id,
                order_number,
                expected_date,
                item_count,
                total_amount
            )
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING *`,
            [
                id,
                business_id,
                supplier_id,
                orderNumber,
                expected_date,
                totalItems,
                totalAmount
            ]
        );

        // Save individual products
        for (const item of items) {
            const quantity = Number(item.quantity);
            const unitPrice = Number(item.unit_price);

            await client.query(
                `INSERT INTO purchase_order_items (
                    purchase_order_id,
                    product_id,
                    quantity,
                    unit_price,
                    total_price
                )
                VALUES ($1, $2, $3, $4, $5)`,
                [
                    id,
                    item.product_id,
                    quantity,
                    unitPrice,
                    quantity * unitPrice
                ]
            );
        }

        await client.query("COMMIT");

        res.status(201).json({
            success: true,
            message: "Purchase order created successfully",
            purchaseOrder: orderResult.rows[0]
        });

    } catch (error) {
        await client.query("ROLLBACK");

        console.error("Create Purchase Order Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to create purchase order"
        });

    } finally {
        client.release();
    }
};



// UPDATE purchase order status
export const updatePurchaseOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { business_id, status } = req.body;

        const allowedStatuses = [
            "Pending",
            "Approved",
            "Received",
            "Cancelled"
        ];

        if (!business_id || !allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Valid business ID and status are required"
            });
        }

        const result = await pool.query(
            `UPDATE purchase_orders
             SET status = $1,
                 updated_at = CURRENT_TIMESTAMP
             WHERE purchase_order_id = $2
             AND business_id = $3
             RETURNING *`,
            [status, id, business_id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Purchase order not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Purchase order status updated successfully",
            purchaseOrder: result.rows[0]
        });

    } catch (error) {
        console.error("Update Purchase Order Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update purchase order status"
        });
    }
};