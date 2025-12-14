// src/seed.js
import { sequelize } from "./src/config/db.js";
import { User } from "./src/models/user.js";
import { Sweet } from "./src/models/sweet.js";
import bcrypt from "bcrypt";

const seed = async () => {
  try {
    await sequelize.sync({ force: true }); // recreate tables

    // Create admin user
    const adminPassword = await bcrypt.hash("admin123", 10);
    await User.create({
      email: "admin@example.com",
      password: adminPassword,
      role: "ADMIN",
    });

    // Create sample sweets
    await Sweet.bulkCreate([
      { name: "Ladoo", category: "Traditional", price: 50, quantity: 20 },
      { name: "Barfi", category: "Traditional", price: 100, quantity: 15 },
      { name: "Chocolate", category: "Modern", price: 150, quantity: 30 },
    ]);

    console.log("✅ Seed data inserted successfully");
    process.exit();
  } catch (err) {
    console.error("❌ Error seeding data:", err);
  }
};

seed();