import pool from "../config/db.js";

async function getLeaderboard(req, res) {
    try {
        const result = await pool.query(`
            SELECT
                u.username,
                MAX(s.score) AS highest_score
            FROM users u
            JOIN scores s ON u.id = s.user_id
            GROUP BY u.id, u.username
            ORDER BY highest_score DESC
            LIMIT 10;
        `);

        return res.json({
            leaderboard: result.rows
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Server error"
        });
    }
}

async function addScore(req, res) {
    const user_id = req.params.id;
    const { score } = req.body;

    try {
        await pool.query(`
            UPDATE scores
            SET score = score + $1
            WHERE user_id = $2
        `, [score, user_id]);

        return res.json({
            message: "Score added successfully"
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Server error"
        });
    }
}

export { getLeaderboard, addScore };