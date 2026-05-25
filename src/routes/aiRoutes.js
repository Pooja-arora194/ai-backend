import express from "express";

import AIController from "../controllers/AIController.js";

const router = express.Router();

router.post("/suggest", (req, res) =>
  AIController.suggest(req, res)
);

export default router;