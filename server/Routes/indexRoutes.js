import express from "express";
import Artisan from "../Models/Artisan.js";
import Speciality from "../Models/Speciality.js";
import getRandomArtisan from "../Utils/utils.js";


const router = express.Router();


router.get("/", async (req, res) => {
  try {
    const artisansAll = await Artisan.findAll({
      include: [{ model: Speciality }]
    });
    const bestArtisans = await getRandomArtisan(artisansAll, 3);
    res.render('index', {
      title: "Artisans du mois",
      artisans: bestArtisans
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/api", async (req, res) => {
  try {
    const artisansAll = await Artisan.findAll({
      include: [{ model: Speciality }]
    });
    const bestArtisans = await getRandomArtisan(artisansAll, 3);
    res.json(bestArtisans);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


export default router;
