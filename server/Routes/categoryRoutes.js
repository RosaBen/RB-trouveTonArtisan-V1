import express from "express";
import Category from "../Models/Category.js";

const router = express.Router();

router.get("/categories", async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.json(categories);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;