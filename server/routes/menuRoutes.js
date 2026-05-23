import express from "express";
import { createMenuItem, deleteMenuItem, getMenu, updateMenuItem } from "../controllers/menuController.js";

const router = express.Router();

router.get("/", getMenu);
router.post("/", createMenuItem);
router.put("/:id", updateMenuItem);
router.delete("/:id", deleteMenuItem);

export default router;
