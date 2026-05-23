import express from "express";
import { customers } from "../data/mockData.js";

const router = express.Router();

router.get("/", (_req, res) => {
  res.json(customers.map(({ password, ...customer }) => customer));
});

export default router;
