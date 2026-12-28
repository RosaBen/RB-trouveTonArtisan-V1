import Artisan from "./Artisan.js";
import Category from "./Category.js";
import Speciality from "./Speciality.js";


Speciality.hasMany(Artisan, {
  foreignKey: 'id_specialite'
});

Artisan.belongsTo(Speciality, {
  foreignKey: 'id_specialite'
});

Category.hasMany(Speciality, {
  foreignKey: 'id_categorie'

});

Speciality.belongsTo(Category, {
  foreignKey: 'id_categorie'
});