
import pool from "../config/db.js";
import bcrypt from "bcryptjs";

// GET all users
export const getUsers = async (req, res) => {
    try {
        const { business_id } = req.query;

        if (!business_id) {
            return res.status(400).json({
                success: false,
                message: "business_id is required"
            });
        }

        const result = await pool.query(
            `SELECT
            u.user_id,
            u.business_id,
            u.role_id,
            u.full_name,
            u.email,
            u.phone,
            u.address,
            u.gender,
            u.is_active,
            u.created_at,
            r.role_name
            FROM users u
            JOIN roles r ON u.role_id = r.role_id
            WHERE u.business_id = $1
            ORDER BY u.user_id DESC`,
            [business_id]
        );

        res.status(200).json({
            success: true,
            users: result.rows
        });

    } catch (error) {
        console.error("Get Users Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch users"
        });
    }
};

// GET all roles
export const getRoles = async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT role_id, role_name, description FROM roles ORDER BY role_id"
        );

        res.status(200).json({
            success: true,
            roles: result.rows
        });

    } catch (error) {
        console.error("Get Roles Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch roles"
        });
    }
};

// CREATE user
export const createUser = async (req, res) => {
    try {
        const {
            business_id,
            role_id,
            full_name,
            email,
            password,
            phone,
            address,
            gender,
            is_active = true
        } = req.body;

        if (
            !business_id ||
            !role_id ||
            !full_name?.trim() ||
            !email?.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Business, role, full name, email and password are required"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 8 characters"
            });
        }

        const existingUser = await pool.query(
            "SELECT user_id FROM users WHERE LOWER(email) = LOWER($1)",
            [email.trim()]
        );

        if (existingUser.rows.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        const passwordHash = await bcrypt.hash(password, 12);

        const result = await pool.query(
            `INSERT INTO users
                (
                    business_id,
                    role_id,
                    full_name,
                    email,
                    password_hash,
                    phone,
                    address,
                    gender,
                    is_active
                )
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
             RETURNING
                user_id,
                business_id,
                role_id,
                full_name,
                email,
                phone,
                address,
                gender,
                is_active,
                created_at`,
            [
                business_id,
                role_id,
                full_name.trim(),
                email.trim().toLowerCase(),
                passwordHash,
                phone?.trim() || null,
                address?.trim() || null,
                gender || null,
                is_active
            ]
        );

        res.status(201).json({
            success: true,
            message: "User created successfully",
            user: result.rows[0]
        });

    } catch (error) {
        console.error("Create User Error:", error);

        if (error.code === "23503") {
            return res.status(400).json({
                success: false,
                message: "Invalid business ID or role ID"
            });
        }

        res.status(500).json({
            success: false,
            message: "Failed to create user"
        });
    }
};

// UPDATE user
export const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            business_id,
            role_id,
            full_name,
            email,
            password,
            phone,
            address,
            gender,
            is_active = true
        } = req.body;

        if (
            !business_id ||
            !role_id ||
            !full_name?.trim() ||
            !email?.trim() ||
            typeof is_active !== "boolean"
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid user details are required"
            });
        }

        const result = await pool.query(
            `UPDATE users
             SET role_id = $1,
                 full_name = $2,
                 email = $3,
                 phone = $4,
                 address = $5,
                 gender = $6,
                 is_active = $7,
                 updated_at = CURRENT_TIMESTAMP
             WHERE user_id = $8 AND business_id = $9
             RETURNING
                 user_id,
                 business_id,
                 role_id,
                 full_name,
                 email,
                 phone,
                 address,
                 gender,
                 is_active`,
            [
                role_id,
                full_name.trim(),
                email.trim().toLowerCase(),
                phone?.trim() || null,
                address?.trim() || null,
                gender || null,
                is_active,
                id,
                business_id
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "User updated successfully",
            user: result.rows[0]
        });

    } catch (error) {
        console.error("Update User Error:", error);

        if (error.code === "23505") {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        res.status(500).json({
            success: false,
            message: "Failed to update user"
        });
    }
};

// SOFT DELETE user
export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { business_id } = req.query;

        if (!business_id) {
            return res.status(400).json({
                success: false,
                message: "business_id is required"
            });
        }

        const result = await pool.query(
            `UPDATE users
             SET is_active = FALSE,
                 updated_at = CURRENT_TIMESTAMP
             WHERE user_id = $1 AND business_id = $2
             RETURNING user_id`,
            [id, business_id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "User deactivated successfully"
        });

    } catch (error) {
        console.error("Delete User Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to deactivate user"
        });
    }
};
