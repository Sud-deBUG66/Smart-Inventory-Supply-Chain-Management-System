
import pool from "../config/db.js";

// GET ALL STOCKS
export const getStocks = async (req, res) => {
    try {
        const { business_id } = req.query;

        if (!business_id || isNaN(Number(business_id))) {
            return res.status(400).json({
                success: false,
                message: "Valid business_id is required"
            });
        }

        const result = await pool.query(
            `SELECT
                s.stock_id,
                s.business_id,
                s.product_id,
                p.product_name,
                p.sku,
                s.quantity,
                s.min_stock_level,
                s.updated_at,
                CASE
                    WHEN s.quantity = 0 THEN 'Out of Stock'
                    WHEN s.quantity <= s.min_stock_level THEN 'Low Stock'
                    ELSE 'In Stock'
                END AS stock_status
            FROM stocks s
            JOIN products p ON p.product_id = s.product_id
            WHERE s.business_id = $1
              AND p.is_active = TRUE
            ORDER BY p.product_name ASC`,
            [business_id]
        );

        res.status(200).json({
            success: true,
            count: result.rows.length,
            stocks: result.rows
        });

    } catch (error) {
        console.error("Get Stocks Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch stocks"
        });
    }
};

// ADD OR REMOVE STOCK
export const updateStock = async (req, res) => {
    const client = await pool.connect();

    try {
        const {
            business_id,
            product_id,
            movement_type,
            quantity,
            notes
        } = req.body;

        if (
            !business_id ||
            !product_id ||
            !["IN", "OUT"].includes(movement_type) ||
            !Number.isInteger(Number(quantity)) ||
            Number(quantity) <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid business_id, product_id, movement_type and quantity are required"
            });
        }

        await client.query("BEGIN");

        // Verify that the product belongs to this business
        const productResult = await client.query(
            `SELECT product_id
             FROM products
             WHERE product_id = $1
               AND business_id = $2
               AND is_active = TRUE`,
            [product_id, business_id]
        );

        if (productResult.rows.length === 0) {
            await client.query("ROLLBACK");

            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        // Create stock record if it does not exist
        await client.query(
            `INSERT INTO stocks (business_id, product_id, quantity)
             VALUES ($1, $2, 0)
             ON CONFLICT (product_id) DO NOTHING`,
            [business_id, product_id]
        );

        // Lock stock row to prevent simultaneous updates
        const stockResult = await client.query(
            `SELECT quantity
             FROM stocks
             WHERE product_id = $1 AND business_id = $2
             FOR UPDATE`,
            [product_id, business_id]
        );

        const previousQuantity = stockResult.rows[0].quantity;
        const changeQuantity = Number(quantity);

        if (
            movement_type === "OUT" &&
            changeQuantity > previousQuantity
        ) {
            await client.query("ROLLBACK");

            return res.status(400).json({
                success: false,
                message: "Insufficient stock"
            });
        }

        const newQuantity =
            movement_type === "IN"
                ? previousQuantity + changeQuantity
                : previousQuantity - changeQuantity;

        // Update current stock
        await client.query(
            `UPDATE stocks
             SET quantity = $1,
                 updated_at = CURRENT_TIMESTAMP
             WHERE product_id = $2 AND business_id = $3`,
            [newQuantity, product_id, business_id]
        );

        // Record stock movement
        await client.query(
            `INSERT INTO stock_movements (
                business_id,
                product_id,
                movement_type,
                quantity,
                previous_quantity,
                new_quantity,
                notes
            )
            VALUES ($1, $2, $3, $4, $5, $6, $7)`,
            [
                business_id,
                product_id,
                movement_type,
                changeQuantity,
                previousQuantity,
                newQuantity,
                notes || null
            ]
        );

        await client.query("COMMIT");

        res.status(200).json({
            success: true,
            message: "Stock updated successfully",
            previousQuantity,
            newQuantity
        });

    } catch (error) {
        await client.query("ROLLBACK");

        console.error("Update Stock Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update stock"
        });

    } finally {
        client.release();
    }
};




// GET STOCK MOVEMENT HISTORY
export const getStockMovements = async (req, res) => {
    try {
        const { business_id } = req.query;

        if (!business_id || isNaN(Number(business_id))) {
            return res.status(400).json({
                success: false,
                message: "Valid business_id is required"
            });
        }

        const result = await pool.query(
            `SELECT
                sm.movement_id,
                sm.business_id,
                sm.product_id,
                p.product_name,
                p.sku,
                sm.movement_type,
                sm.quantity,
                sm.previous_quantity,
                sm.new_quantity,
                sm.notes,
                sm.created_at
            FROM stock_movements sm
            JOIN products p
                ON p.product_id = sm.product_id
            WHERE sm.business_id = $1
             AND p.is_active = TRUE
            ORDER BY sm.created_at DESC`,
            [business_id]
        );

        res.status(200).json({
            success: true,
            count: result.rows.length,
            movements: result.rows
        });

    } catch (error) {
        console.error("Get Stock Movements Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch stock movements"
        });
    }
};


// GET LOW STOCK PRODUCTS
export const getLowStockProducts = async (req, res) => {
    try {
        const { business_id } = req.query;

        if (!business_id || isNaN(Number(business_id))) {
            return res.status(400).json({
                success: false,
                message: "Valid business_id is required"
            });
        }

        const result = await pool.query(
            `SELECT
                s.stock_id,
                s.business_id,
                s.product_id,
                p.product_name,
                p.sku,
                s.quantity,
                s.min_stock_level
            FROM stocks s
            JOIN products p
                ON p.product_id = s.product_id
            WHERE s.business_id = $1
              AND p.is_active = TRUE
              AND s.quantity <= s.min_stock_level
            ORDER BY s.quantity ASC`,
            [business_id]
        );

        res.status(200).json({
            success: true,
            count: result.rows.length,
            data: result.rows
        });

    } catch (error) {
        console.error("Get Low Stock Products Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch low stock products"
        });
    }
};


// GET MONTHLY STOCK MOVEMENT SUMMARY
export const getMonthlyStockMovements = async (req, res) => {
    try {
        const { business_id, year } = req.query;

        if (!business_id || isNaN(Number(business_id))) {
            return res.status(400).json({
                success: false,
                message: "Valid business_id is required"
            });
        }

        const selectedYear = Number(year) || new Date().getFullYear();

        if (
            !Number.isInteger(selectedYear) ||
            selectedYear < 2000 ||
            selectedYear > 2100
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid year is required"
            });
        }

        const result = await pool.query(
            `WITH months AS (
                SELECT generate_series(
                    make_date($2, 1, 1),
                    make_date($2, 12, 1),
                    interval '1 month'
                ) AS month
            ),
            movement_totals AS (
                SELECT
                    DATE_TRUNC('month', created_at) AS month,
                    SUM(
                        CASE WHEN movement_type = 'IN'
                        THEN quantity ELSE 0 END
                    ) AS stock_in,
                    SUM(
                        CASE WHEN movement_type = 'OUT'
                        THEN quantity ELSE 0 END
                    ) AS stock_out
                FROM stock_movements
                WHERE business_id = $1
                  AND created_at >= make_date($2, 1, 1)
                  AND created_at < make_date($2 + 1, 1, 1)
                GROUP BY DATE_TRUNC('month', created_at)
            )
            SELECT
                TO_CHAR(months.month, 'Mon') AS month,
                COALESCE(movement_totals.stock_in, 0) AS stock_in,
                COALESCE(movement_totals.stock_out, 0) AS stock_out
            FROM months
            LEFT JOIN movement_totals
                ON months.month = movement_totals.month
            ORDER BY months.month`,
            [business_id, selectedYear]
        );

        res.status(200).json({
            success: true,
            data: result.rows
        });

    } catch (error) {
        console.error("Monthly Stock Movements Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch monthly stock movements"
        });
    }
};
