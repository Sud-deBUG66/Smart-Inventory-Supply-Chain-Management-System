
import pool from "../config/db.js";

// GET all categories
export const getCategories = async (req, res) => {
    try {
        const { business_id } = req.query;

        if (!business_id) {
            return res.status(400).json({
                success: false,
                message: "Business ID is required"
            });
        }

        const result = await pool.query(
            `SELECT category_id, business_id, category_name, description, created_at
             FROM categories
             WHERE business_id = $1
             ORDER BY created_at DESC`,
            [business_id]
        );

        res.status(200).json({
            success: true,
            categories: result.rows
        });

    } catch (error) {
        console.error("Get Categories Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch categories"
        });
    }
};

// CREATE category
export const createCategory = async (req, res) => {
    try {
        const { business_id, category_name, description } = req.body;

        if (!business_id || !category_name?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Business ID and category name are required"
            });
        }

        const result = await pool.query(
            `INSERT INTO categories
             (business_id, category_name, description)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [
                business_id,
                category_name.trim(),
                description?.trim() || null
            ]
        );

        res.status(201).json({
            success: true,
            message: "Category created successfully",
            category: result.rows[0]
        });

    } catch (error) {
        console.error("Create Category Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to create category"
        });
    }
};

// DELETE category
export const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { business_id } = req.query;

        if (!id || !business_id) {
            return res.status(400).json({
                success: false,
                message: "Category ID and business ID are required"
            });
        }

        const result = await pool.query(
            `DELETE FROM categories
             WHERE category_id = $1 AND business_id = $2
             RETURNING category_id`,
            [id, business_id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Category deleted successfully"
        });

    } catch (error) {
        console.error("Delete Category Error:", error);

        if (error.code === "23503") {
            return res.status(409).json({
                success: false,
                message: "This category is assigned to products and cannot be deleted."
            });
        }

        res.status(500).json({
            success: false,
            message: "Failed to delete category"
        });
    }
};



// UPDATE category
export const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { business_id, category_name, description } = req.body;

        if (!id || !business_id || !category_name?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Category ID, business ID and category name are required"
            });
        }

        const result = await pool.query(
            `UPDATE categories
             SET category_name = $1,
                 description = $2
             WHERE category_id = $3
               AND business_id = $4
             RETURNING *`,
            [
                category_name.trim(),
                description?.trim() || null,
                id,
                business_id
            ]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Category updated successfully",
            category: result.rows[0]
        });

    } catch (error) {
        console.error("Update Category Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update category"
        });
    }
};

