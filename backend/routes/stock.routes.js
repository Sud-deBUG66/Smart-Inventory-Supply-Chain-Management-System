
import express from "express";
import {
    getStocks,
    updateStock,
    getStockMovements,
    getLowStockProducts,
    getMonthlyStockMovements
} from "../controllers/stock.controller.js";

const router = express.Router();

router.get("/", getStocks);
router.get("/low-stock", getLowStockProducts);
router.get("/monthly-movements", getMonthlyStockMovements);
router.post("/update", updateStock);
router.get("/movements", getStockMovements);

export default router;
