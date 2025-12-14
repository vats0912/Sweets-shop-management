import { Sweet } from "../models/sweet.js";

// Purchase a sweet (USER/ADMIN)
export const purchaseSweet = async (req, res) => {
  try {
    const { id } = req.params;
    const { qty } = req.body;
    const sweet = await Sweet.findByPk(id);

    if (!sweet) return res.status(404).json({ error: "Sweet not found" });
    if (sweet.quantity < qty) return res.status(400).json({ error: "Insufficient stock" });

    sweet.quantity -= qty;
    await sweet.save();

    res.json({ message: "Purchase successful", sweet });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Restock a sweet (Admin only)
export const restockSweet = async (req, res) => {
  try {
    const { id } = req.params;
    const { qty } = req.body;
    const sweet = await Sweet.findByPk(id);

    if (!sweet) return res.status(404).json({ error: "Sweet not found" });

    sweet.quantity += qty;
    await sweet.save();

    res.json({ message: "Restock successful", sweet });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};