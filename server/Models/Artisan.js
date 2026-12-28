import { DataTypes } from "sequelize";
import { sequelize } from "../DB/database.js";

const Artisan = sequelize.define("Artisan", {
  id_artisan: {
    type: DataTypes.INTEGER,
    allowNull: false,
    autoIncrement: true,
    primaryKey: true
  },
  nom: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  bio: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  ville: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  web: {
    type: DataTypes.STRING,
    unique: true,
  },
  note: {
    type: DataTypes.DECIMAL(2, 1),
    allowNull: false,
  },
  isTop: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  id_specialite: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: "artisan",
  timestamps: false
});

export default Artisan;