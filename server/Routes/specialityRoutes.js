import express from "express";
import Speciality from "../Models/Speciality.js";
import Category from "../Models/Category.js";

const router = express.Router();

router.get("/specialites", async (req, res) => {
  try {
    const specialites = await Speciality.findAll({
      include: [{ model: Category }]
    });
    res.json(specialites);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;