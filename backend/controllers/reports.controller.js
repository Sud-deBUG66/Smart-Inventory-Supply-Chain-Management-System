
import pool from "../config/db.js";

export const getReportStats = async (req, res) => {
    try {
        const { business_id } = req.query;

        if (!business_id) {
            return res.status(400).json({
                success: false,
                message: "business_id is required"
            });
        }

        const result = await pool.query(
            `SELECT
                (SELECT COALESCE(SUM(total_amount), 0)
                 FROM sales_orders
                 WHERE business_id = $1) AS total_revenue,

                (SELECT COUNT(*)
                 FROM sales_orders
                 WHERE business_id = $1) AS total_orders,

                (SELECT COUNT(*)
                 FROM products
                 WHERE business_id = $1) AS total_products,

                (SELECT COUNT(*)
                 FROM stocks
                 WHERE business_id = $1
                   AND quantity <= min_stock_level) AS low_stock`,
            [business_id]
        );

        res.status(200).json({
            success: true,
            stats: result.rows[0]
        });

    } catch (error) {
        console.error("Report Stats Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch report statistics"
        });
    }
};



export const getMonthlySales = async (req, res) => {
    try {
        const { business_id, year } = req.query;

        if (!business_id || !year) {
            return res.status(400).json({
                success: false,
                message: "business_id and year are required"
            });
        }

        const result = await pool.query(
            `WITH months AS (
                SELECT generate_series(
                    make_date($2::int, 1, 1),
                    make_date($2::int, 12, 1),
                    interval '1 month'
                ) AS month_start
            )
            SELECT
                TO_CHAR(months.month_start, 'Mon') AS month,
                COALESCE(SUM(s.total_amount), 0) AS sales,
                COUNT(s.sales_order_id) AS orders
            FROM months
            LEFT JOIN sales_orders s
                ON s.business_id = $1
                AND s.order_date >= months.month_start
                AND s.order_date < months.month_start + interval '1 month'
            GROUP BY months.month_start
            ORDER BY months.month_start`,
            [business_id, year]
        );

        res.status(200).json({
            success: true,
            monthlySales: result.rows
        });

    } catch (error) {
        console.error("Monthly Sales Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch monthly sales"
        });
    }
};



export const getStockByCategory = async (req, res) => {
    try {
        const { business_id } = req.query;

        if (!business_id) {
            return res.status(400).json({
                success: false,
                message: "business_id is required"
            });
        }

        const result = await pool.query(
            `SELECT
                c.category_name AS category,
                COALESCE(SUM(s.quantity), 0) AS quantity
             FROM categories c
             LEFT JOIN products p
                ON p.category_id = c.category_id
                AND p.business_id = c.business_id
             LEFT JOIN stocks s
                ON s.product_id = p.product_id
                AND s.business_id = p.business_id
             WHERE c.business_id = $1
             GROUP BY c.category_id, c.category_name
             ORDER BY quantity DESC`,
            [business_id]
        );

        res.status(200).json({
            success: true,
            stockByCategory: result.rows
        });

    } catch (error) {
        console.error("Stock By Category Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch stock by category"
        });
    }
};

export const getRecentSales = async (req, res) => {
    try {
        const { business_id } = req.query;

        if (!business_id) {
            return res.status(400).json({
                success: false,
                message: "business_id is required"
            });
        }

        const result = await pool.query(
            `SELECT
                sales_order_id,
                order_number,
                customer_name,
                order_date,
                total_amount,
                status,
                payment_status
             FROM sales_orders
             WHERE business_id = $1
             ORDER BY order_date DESC
             LIMIT 5`,
            [business_id]
        );

        res.status(200).json({
            success: true,
            recentSales: result.rows
        });

    } catch (error) {
        console.error("Recent Sales Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch recent sales"
        });
    }
};


export const getMonthlySalesOverview = async (req, res) => {
    try {
        const { business_id, year } = req.query;

        const result = await pool.query(
            `SELECT
            TO_CHAR(
              DATE_TRUNC('month', order_date),
              'Mon'
            ) AS month,
            COALESCE(SUM(item_count), 0) AS sales,
            COALESCE(SUM(total_amount), 0) AS revenue
         FROM sales_orders
         WHERE business_id = $1
           AND EXTRACT(YEAR FROM order_date) = $2
         GROUP BY DATE_TRUNC('month', order_date)
         ORDER BY DATE_TRUNC('month', order_date)`,
            [business_id, year]
        );

        res.status(200).json({
            success: true,
            data: result.rows,
        });
    } catch (error) {
        console.error("Monthly sales overview error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch monthly sales overview",
        });
    }
};

// Get Home Dashboard Statistics
export const getHomeDashboardStats = async (req, res) => {
    try {
        const { business_id } = req.query;

        const result = await pool.query(
            `SELECT
            (
              SELECT COUNT(*)
              FROM products
              WHERE business_id = $1
                AND is_active = TRUE
            ) AS total_products,
  
            (
              SELECT COALESCE(SUM(s.quantity * p.purchase_price), 0)
              FROM stocks s
              JOIN products p ON s.product_id = p.product_id
              WHERE s.business_id = $1
            ) AS total_stock_value,
  
            (
              SELECT COALESCE(SUM(quantity), 0)
              FROM stock_movements
              WHERE business_id = $1
                AND movement_type = 'IN'
                AND DATE_TRUNC('month', created_at) =
                    DATE_TRUNC('month', CURRENT_DATE)
                AND DATE_TRUNC('year', created_at) =
                    DATE_TRUNC('year', CURRENT_DATE)
            ) AS stock_in,
  
            (
              SELECT COALESCE(SUM(quantity), 0)
              FROM stock_movements
              WHERE business_id = $1
                AND movement_type = 'OUT'
                AND DATE_TRUNC('month', created_at) =
                    DATE_TRUNC('month', CURRENT_DATE)
                AND DATE_TRUNC('year', created_at) =
                    DATE_TRUNC('year', CURRENT_DATE)
            ) AS stock_out`,
            [business_id]
        );

        res.status(200).json({
            success: true,
            data: result.rows[0],
        });
    } catch (error) {
        console.error("Home dashboard stats error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard statistics",
        });
    }
};