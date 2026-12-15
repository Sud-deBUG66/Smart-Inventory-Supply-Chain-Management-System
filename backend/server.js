import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import pool from "./config/db.js";
import productRoutes from "./routes/products.routes.js";
import stockRoutes from "./routes/stock.routes.js";
import supplierRoutes from "./routes/suppliers.routes.js";
import purchaseOrderRoutes from "./routes/purchaseOrders.routes.js";
import categoryRoutes from "./routes/categories.routes.js";
import salesOrderRoutes from "./routes/salesOrders.routes.js";
import userRoutes from "./routes/users.routes.js";
import reportRoutes from "./routes/reports.routes.js";

dotenv.config();

const app = express();

// 1. Middleware
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// 2. Server test API
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Smart Inventory Backend is Running!"
    });
});


// 3. Database connection test
app.get("/api/health/db", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");

        res.status(200).json({
            success: true,
            message: "PostgreSQL connected successfully!",
            databaseTime: result.rows[0].now
        });

    } catch (error) {
        console.error("Database Error:", error);

        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

// 4. Product Routes (AFTER middleware)
app.use("/api/products", productRoutes);
app.use("/api/stocks", stockRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/purchase-orders", purchaseOrderRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/sales-orders", salesOrderRoutes);
app.use("/api/users", userRoutes);
app.use("/api/reports", reportRoutes);



// 5. Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
