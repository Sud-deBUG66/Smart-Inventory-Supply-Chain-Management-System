import pool from "../config/db.js";

export const getProducts = async (req, res) => {
    try {
        const { business_id } = req.query;

        if (!business_id || !Number.isInteger(Number(business_id)) || Number(business_id) <= 0) {
            return res.status(400).json({
                success: false,
                message: "A valid business_id is required"
            });
        }

        const query = `
            SELECT
                p.product_id,
                p.product_name,
                p.sku,
                p.barcode,
                p.description,
                p.purchase_price,
                p.selling_price,
                p.unit,
                p.image_url,
                p.is_active,
                p.created_at,
                c.category_id,
                c.category_name
            FROM products p
            INNER JOIN categories c
                ON p.category_id = c.category_id
                AND p.business_id = c.business_id
                WHERE p.business_id = $1
                AND p.is_active = TRUE
                ORDER BY p.created_at DESC
        `;

        const result = await pool.query(query, [Number(business_id)]);

        return res.status(200).json({
            success: true,
            count: result.rows.length,
            products: result.rows
        });

    } catch (error) {
        console.error("Get Products Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch products"
        });
    }
};



export const getProductById = async (req, res) => {
    try {
        const productId = Number(req.params.id);
        const businessId = Number(req.query.business_id);

        if (
            !Number.isInteger(productId) || productId <= 0 ||
            !Number.isInteger(businessId) || businessId <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid product ID and business_id are required"
            });
        }

        const query = `
            SELECT
                p.product_id,
                p.product_name,
                p.sku,
                p.barcode,
                p.description,
                p.purchase_price,
                p.selling_price,
                p.unit,
                p.image_url,
                p.is_active,
                c.category_id,
                c.category_name
            FROM products p
            INNER JOIN categories c
                ON p.category_id = c.category_id
                AND p.business_id = c.business_id
            WHERE p.product_id = $1
            AND p.business_id = $2
            AND p.is_active = TRUE
        `;

        const result = await pool.query(query, [
            productId,
            businessId
        ]);

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        return res.status(200).json({
            success: true,
            product: result.rows[0]
        });

    } catch (error) {
        console.error("Get Product Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch product"
        });
    }
};


export const createProduct = async (req, res) => {
    const client = await pool.connect();

    try {
        const {
            business_id,
            category_id,
            product_name,
            sku,
            barcode,
            description,
            purchase_price,
            selling_price,
            unit
        } = req.body;

        if (
            !business_id ||
            !category_id ||
            !product_name?.trim() ||
            !sku?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Business, category, product name and SKU are required"
            });
        }

        const businessId = Number(business_id);
        const categoryId = Number(category_id);
        const purchasePrice = Number(purchase_price ?? 0);
        const sellingPrice = Number(selling_price ?? 0);

        if (
            !Number.isInteger(businessId) || businessId <= 0 ||
            !Number.isInteger(categoryId) || categoryId <= 0 ||
            !Number.isFinite(purchasePrice) || purchasePrice < 0 ||
            !Number.isFinite(sellingPrice) || sellingPrice < 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid business, category or price values"
            });
        }

        await client.query("BEGIN");

        // 1. Create product
        const productResult = await client.query(
            `INSERT INTO products (
                business_id,
                category_id,
                product_name,
                sku,
                barcode,
                description,
                purchase_price,
                selling_price,
                unit
            )
            SELECT
                b.business_id,
                c.category_id,
                $3, $4, $5, $6, $7, $8, $9
            FROM businesses b
            INNER JOIN categories c
                ON c.business_id = b.business_id
            WHERE b.business_id = $1
            AND c.category_id = $2
            RETURNING *`,
            [
                businessId,
                categoryId,
                product_name.trim(),
                sku.trim(),
                barcode || null,
                description || null,
                purchasePrice,
                sellingPrice,
                unit || "piece"
            ]
        );

        if (productResult.rowCount === 0) {
            await client.query("ROLLBACK");

            return res.status(400).json({
                success: false,
                message: "Business or category not found"
            });
        }

        const newProduct = productResult.rows[0];

        // 2. Automatically create stock record
        await client.query(
            `INSERT INTO stocks (
                business_id,
                product_id,
                quantity,
                min_stock_level
            )
            VALUES ($1, $2, $3, $4)`,
            [
                businessId,
                newProduct.product_id,
                0,
                5
            ]
        );

        // 3. Save both operations
        await client.query("COMMIT");

        return res.status(201).json({
            success: true,
            message: "Product and initial stock created successfully",
            product: newProduct
        });

    } catch (error) {
        await client.query("ROLLBACK");

        console.error("Create Product Error:", error);

        if (error.code === "23505") {
            return res.status(409).json({
                success: false,
                message: "A product with this SKU already exists for this business"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to create product and stock"
        });

    } finally {
        client.release();
    }
};


export const updateProduct = async (req, res) => {
    try {
        const productId = Number(req.params.id);

        const {
            business_id,
            category_id,
            product_name,
            sku,
            barcode,
            description,
            purchase_price,
            selling_price,
            unit
        } = req.body ?? {};


        if (
            !Number.isInteger(productId) || productId <= 0 ||
            !Number.isInteger(Number(business_id)) || Number(business_id) <= 0 ||
            !Number.isInteger(Number(category_id)) || Number(category_id) <= 0 ||
            !product_name?.trim() ||
            !sku?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid product, business, category, name and SKU are required"
            });
        }

        const purchasePrice = Number(purchase_price ?? 0);
        const sellingPrice = Number(selling_price ?? 0);

        if (
            !Number.isFinite(purchasePrice) || purchasePrice < 0 ||
            !Number.isFinite(sellingPrice) || sellingPrice < 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Product prices must be valid non-negative numbers"
            });
        }

        const query = `
            UPDATE products p
            SET
                category_id = c.category_id,
                product_name = $4,
                sku = $5,
                barcode = $6,
                description = $7,
                purchase_price = $8,
                selling_price = $9,
                unit = $10,
                updated_at = CURRENT_TIMESTAMP
            FROM categories c
            WHERE p.product_id = $1
            AND p.business_id = $2
            AND c.category_id = $3
            AND c.business_id = $2
            AND p.business_id = c.business_id
            RETURNING p.*
        `;

        const values = [
            productId,
            Number(business_id),
            Number(category_id),
            product_name.trim(),
            sku.trim(),
            barcode || null,
            description || null,
            purchasePrice,
            sellingPrice,
            unit || "piece"
        ];

        const result = await pool.query(query, values);

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Product, business or category not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product updated successfully",
            product: result.rows[0]
        });

    } catch (error) {
        console.error("Update Product Error:", error);

        if (error.code === "23505") {
            return res.status(409).json({
                success: false,
                message: "This SKU already exists for this business"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to update product"
        });
    }
};



export const deleteProduct = async (req, res) => {
    try {
        const productId = Number(req.params.id);
        const businessId = Number(req.query.business_id);

        if (
            !Number.isInteger(productId) || productId <= 0 ||
            !Number.isInteger(businessId) || businessId <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid product ID and business_id are required"
            });
        }

        const query = `
            UPDATE products
            SET
                is_active = FALSE,
                updated_at = CURRENT_TIMESTAMP
            WHERE product_id = $1
            AND business_id = $2
            AND is_active = TRUE
            RETURNING product_id, product_name, sku, is_active
        `;

        const result = await pool.query(query, [
            productId,
            businessId
        ]);

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Active product not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully",
            product: result.rows[0]
        });

    } catch (error) {
        console.error("Delete Product Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete product"
        });
    }
};
