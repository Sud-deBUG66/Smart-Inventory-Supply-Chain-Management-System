
import express from "express";

import {
    getSalesOrders,
    createSalesOrder,
    updateSalesOrderStatus,
    updatePaymentStatus
} from "../controllers/salesOrders.controller.js";

const router = express.Router();

router.get("/", getSalesOrders);
router.post("/", createSalesOrder);
router.put("/:id/status", updateSalesOrderStatus);
router.put("/:id/payment", updatePaymentStatus);

export default router;
