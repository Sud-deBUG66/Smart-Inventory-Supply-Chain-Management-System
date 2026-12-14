
import express from "express";

import {
    getStocks,
    updateStock,
    getStockMovements
} from "../controllers/stock.controller.js";

const router = express.Router();

router.get("/", getStocks);
router.post("/update", updateStock);
router.get("/movements", getStockMovements);

export default router;
