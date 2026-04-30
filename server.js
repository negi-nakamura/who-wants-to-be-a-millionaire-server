import express from "express"
import authRoutes from "./routes/auth.js";
import leaderboardRoutes from "./routes/leaderboard.js";
import questionRoutes from "./routes/question.js";
import dotenv from "dotenv";

dotenv.config();

const app = express()
// const port = process.env.SERVER_PORT || 5000

app.use(express.json());
app.use("/api/auth", authRoutes)
app.use("/api/leaderboard", leaderboardRoutes)
app.use("/api/questions", questionRoutes)

// app.listen(port, "0.0.0.0", () => {
//     console.log(`Server is running on port ${port}`)
// })

export default app