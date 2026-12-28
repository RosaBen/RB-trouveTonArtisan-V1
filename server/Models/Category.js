import { DataTypes } from "sequelize";
import { sequelize } from "../DB/database.js";

const Category = sequelize.define("Category", {
  id_categorie: {
    type: DataTypes.INTEGER,
    allowNull: false,
    autoIncrement: true,
    primaryKey: true
  },
  nom: {
    type: DataTypes.STRING,
    allowNull: false,
  }
}, {
  tableName: "categorie",
  timestamps: false
});


export default Category;