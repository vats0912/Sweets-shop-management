import express from "express";
import { authenticateToken } from "../middleware/authMiddleware.js";
import { requireAdmin } from "../middleware/roleMiddleware.js";
import {
  addSweet,
  getSweets,
  searchSweets,
  updateSweet,
  deleteSweet
} from "../controllers/sweetController.js";

const router = express.Router();

// Protected routes
router.post("/", authenticateToken, requireAdmin, addSweet);
router.get("/", authenticateToken, getSweets);
router.get("/search", authenticateToken, searchSweets);
router.put("/:id", authenticateToken, requireAdmin, updateSweet);
router.delete("/:id", authenticateToken, requireAdmin, deleteSweet);

export default router;