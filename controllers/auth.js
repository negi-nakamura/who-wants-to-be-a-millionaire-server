import pool from "../config/db.js"

async function login(req, res) {
    try {
        const { username, password } = req.body || {};

        if (!username || !password) {
            return res.status(400).json({
                message: "Username and password required"
            });
        }

        const result = await pool.query(
            "SELECT id, username FROM users WHERE username = $1 AND password = $2",
            [username, password]
        );

        const user = result.rows[0];

        if (!user) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        return res.json({...user, message: "Login successfully"});

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Server error"
        });
    }
}

async function register(req, res) {
    try {
        const { username, password } = req.body || {};

        if (!username || !password) {
            return res.status(400).json({
                message: "Username and password required"
            });
        }

        const existingUser = await pool.query(
            "SELECT id FROM users WHERE username = $1",
            [username]
        );

        if (existingUser.rows.length > 0) {
            return res.status(409).json({
                message: "Username already exists"
            });
        }

        const result = await pool.query(
            "INSERT INTO users (username, password) VALUES ($1, $2) RETURNING id, username",
            [username, password]
        );

        const user = result.rows[0];

        await pool.query(
            "INSERT INTO scores (user_id, score) VALUES ($1, $2)",
            [user.id, 0]
        );

        return res.status(201).json({
            message: "Account created successfully",
            user
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Server error"
        });
    }
}

export { login, register }