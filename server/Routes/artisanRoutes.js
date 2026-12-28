import express from "express";
import Artisan from "../Models/Artisan.js";

const router = express.Router();


router.get("/artisans", async (req, res) => {
  try {
    const artisans = await Artisan.findAll();
    res.json(artisans);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

