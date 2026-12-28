DROP DATABASE IF EXISTS trouveMonArtisan;

CREATE DATABASE trouveMonArtisan;

USE trouveMonArtisan;

CREATE TABLE categorie(
  id_categorie INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE specialite(
  id_specialite INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(50) UNIQUE NOT NULL,
  id_categorie INT NOT NULL,
  Foreign Key (id_categorie) REFERENCES categorie(id_categorie)
);

CREATE TABLE artisan(
  id_artisan INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(50) NOT NULL,
  bio VARCHAR(200) NOT NULL,
  ville VARCHAR(50) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  web VARCHAR(100) UNIQUE DEFAULT NULL,
  note DECIMAL(2,1) NOT NULL,
  isTop BOOLEAN NOT NULL DEFAULT FALSE,
  id_specialite INT NOT NULL,
  Foreign Key (id_specialite) REFERENCES specialite(id_specialite)
);
