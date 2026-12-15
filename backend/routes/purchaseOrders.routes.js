import express from "express";

import {
    getPurchaseOrders,
    createPurchaseOrder,
    updatePurchaseOrderStatus
} from "../controllers/purchaseOrders.controller.js";

const router = express.Router();

// Get all purchase orders
router.get("/", getPurchaseOrders);

// Create purchase order
router.post("/", createPurchaseOrder);

// Update purchase order status
router.put("/:id/status", updatePurchaseOrderStatus);

export default router;