import express from "express";
import {
    getReportStats,
    getMonthlySales,
    getStockByCategory,
    getRecentSales
} from "../controllers/reports.controller.js";

const router = express.Router();

router.get("/stats", getReportStats);
router.get("/monthly-sales", getMonthlySales);
router.get("/stock-by-category", getStockByCategory);
router.get("/recent-sales", getRecentSales);

export default router;