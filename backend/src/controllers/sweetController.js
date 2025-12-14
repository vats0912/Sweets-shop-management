import { Sweet } from "../models/sweet.js";
import { Op } from "sequelize"; // ✅ Import Sequelize operators


export const addSweet = async (req, res) => {
  try {
    const { name, category, price, quantity } = req.body;

    const sweet = await Sweet.create({
      name,
      category,
      price: Number(price),      // ✅ Ensure numeric
      quantity: Number(quantity) // ✅ Ensure numeric
    });

    res.status(201).json(sweet);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all sweets
export const getSweets = async (req, res) => {
  try {
    const sweets = await Sweet.findAll();
    res.json(sweets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Search sweets by name, category, or price range
export const searchSweets = async (req, res) => {
  try {
    const { name, category, minPrice, maxPrice } = req.query;
    const where = {};

    if (name) {
      where.name = { [Op.iLike]: `%${name}%` }; // ✅ Case-insensitive search
    }
    if (category) {
      where.category = category;
    }
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price[Op.gte] = parseFloat(minPrice);
      if (maxPrice) where.price[Op.lte] = parseFloat(maxPrice);
    }

    const sweets = await Sweet.findAll({ where });
    res.json(sweets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update sweet details (Admin only)
export const updateSweet = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, price, quantity } = req.body;

    const sweet = await Sweet.findByPk(id);
    if (!sweet) return res.status(404).json({ error: "Sweet not found" });

    await sweet.update({
      name,
      category,
      price: Number(price),
      quantity: Number(quantity),
    });

    res.json(sweet);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete sweet (Admin only)
export const deleteSweet = async (req, res) => {
  try {
    const { id } = req.params;

    const sweet = await Sweet.findByPk(id);
    if (!sweet) return res.status(404).json({ error: "Sweet not found" });

    await sweet.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};