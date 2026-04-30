import express from "express";

const router = express.Router();

import { getLeaderboard, addScore } from "./../controllers/leaderboard.js";

router.get("/", getLeaderboard);
router.post("/:id", addScore);

export default router;