
import express from "express";

import {
    getUsers,
    getRoles,
    createUser,
    updateUser,
    deleteUser
} from "../controllers/users.controller.js";

const router = express.Router();

// Get all users
router.get("/", getUsers);

// Get available roles
router.get("/roles", getRoles);

// Create user
router.post("/", createUser);

// Update user
router.put("/:id", updateUser);

// Deactivate user
router.delete("/:id", deleteUser);

export default router;
