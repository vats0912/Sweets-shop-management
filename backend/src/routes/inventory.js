import express from "express";
import { authenticateToken } from "../middleware/authMiddleware.js";
import { requireAdmin } from "../middleware/roleMiddleware.js";
import { purchaseSweet, restockSweet } from "../controllers/inventoryController.js";

const router = express.Router();

// Purchase (any authenticated user)
router.post("/:id/purchase", authenticateToken, purchaseSweet);

// Restock (admin only)
router.post("/:id/restock", authenticateToken, requireAdmin, restockSweet);

export default router;