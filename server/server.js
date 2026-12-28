import express from "express";
import { sequelize } from "./DB/database.js";
import "./Models/Association.js";
import artisanRoutes from "./Routes/artisanRoutes.js";
import categoryRoutes from "./Routes/categoryRoutes.js";
import specialityRoutes from "./Routes/specialityRoutes.js";
import indexRoutes from "./Routes/indexRoutes.js";



const app = express();

const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', './views');


app.use(express.json());
app.use(indexRoutes);
app.use(artisanRoutes);
app.use(categoryRoutes);
app.use(specialityRoutes);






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