import express from "express";
import { payments } from "../data/mockData.js";

const router = express.Router();

router.get("/", (_req, res) => {
  res.json(payments);
});

export default router;
