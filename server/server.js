import express from "express";
import { sequelize } from "./DB/database.js";
import "./Models/Association.js";
import artisanRoutes from "./Routes/artisanRoutes.js";
import categoryRoutes from "./Routes/categoryRoutes.js";
import specialityRoutes from "./Routes/specialityRoutes.js";



const app = express();

const PORT = 3000;

app.use(express.json());
app.use(artisanRoutes);
app.use(categoryRoutes);
app.use(specialityRoutes);


app.get('/', (req, res) => { res.send("hello"); });





app.listen(PORT, async () => {
  console.log(`server running: ${PORT}`);
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
    await sequelize.sync();
    console.log('Databse synced');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
});