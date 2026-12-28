import express from "express";
import { sequelize } from "./DB/database.js";
import artisanRoutes from "./Routes/artisanRoutes.js";


const app = express();

const PORT = 3000;

app.use(express.json());
app.use(artisanRoutes);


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