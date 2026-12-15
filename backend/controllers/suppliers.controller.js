
import pool from "../config/db.js";

// GET: Fetch all suppliers for a business
export const getSuppliers = async (req, res) => {
    try {
        const { business_id } = req.query;

        if (!business_id || isNaN(Number(business_id))) {
            return res.status(400).json({
                success: false,
                message: "Valid business_id is required"
            });
        }

        const result = await pool.query(
            `SELECT *
             FROM suppliers
             WHERE business_id = $1
             ORDER BY created_at DESC`,
            [business_id]
        );

        res.status(200).json({
            success: true,
            count: result.rows.length,
            suppliers: result.rows
        });

    } catch (error) {
        console.error("Get Suppliers Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch suppliers"
        });
    }
};

// POST: Create a supplier
export const createSupplier = async (req, res) => {
    try {
        const {
            business_id,
            name,
            company,
            email,
            phone,
            address,
            status
        } = req.body;

        if (
            !business_id ||
            !name ||
            !company ||
            !email ||
            !phone ||
            !address
        ) {
            return res.status(400).json({
                success: false,
                message: "All required supplier fields must be provided"
            });
        }

        const result = await pool.query(
            `INSERT INTO suppliers
             (business_id, name, company, email, phone, address, status)
             VALUES ($1, $2, $3, $4, $5, $6, $7)
             RETURNING *`,
            [
                business_id,
                name,
                company,
                email,
                phone,
                address,
                status || "Active"
            ]
        );

        res.status(201).json({
            success: true,
            message: "Supplier created successfully",
            supplier: result.rows[0]
        });

    } catch (error) {
        console.error("Create Supplier Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to create supplier"
        });
    }
};

// PUT: Update a supplier
export const updateSupplier = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            business_id,
            name,
            company,
            email,
            phone,
            address,
            status
        } = req.body;

        if (!id || !business_id || !name || !company ||
            !email || !phone || !address || !status) {
            return res.status(400).json({
                success: false,
                message: "All required supplier fields must be provided"
            });
        }

        const result = await pool.query(
            `UPDATE suppliers
             SET name = $1,
                 company = $2,
                 email = $3,
                 phone = $4,
                 address = $5,
                 status = $6,
                 updated_at = CURRENT_TIMESTAMP
             WHERE supplier_id = $7
             AND business_id = $8
             RETURNING *`,
            [
                name,
                company,
                email,
                phone,
                address,
                status,
                id,
                business_id
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Supplier not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Supplier updated successfully",
            supplier: result.rows[0]
        });

    } catch (error) {
        console.error("Update Supplier Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to update supplier"
        });
    }
};

// DELETE: Mark supplier as inactive
export const deleteSupplier = async (req, res) => {
    try {
        const { id } = req.params;
        const { business_id } = req.query;

        if (!id || !business_id) {
            return res.status(400).json({
                success: false,
                message: "Supplier ID and business_id are required"
            });
        }

        const result = await pool.query(
            `UPDATE suppliers
             SET status = 'Inactive',
                 updated_at = CURRENT_TIMESTAMP
             WHERE supplier_id = $1
             AND business_id = $2
             RETURNING *`,
            [id, business_id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Supplier not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Supplier marked as inactive"
        });

    } catch (error) {
        console.error("Delete Supplier Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to delete supplier"
        });
    }
};
