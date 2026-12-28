import { DataTypes } from "sequelize";
import { sequelize } from "../DB/database.js";

const Speciality = sequelize.define("Speciality", {
  id_specialite: {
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
  tableName: "specialite",
  timestamps: false
});


export default Speciality;