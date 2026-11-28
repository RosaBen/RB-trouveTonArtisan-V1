USE trouveMonArtisan;

INSERT INTO categorie (nom) VALUES ('alimentation'),
('bâtiment'),
('fabrication'),
('services');

INSERT INTO specialite (nom, id_categorie) VALUES ('boucher',1),
('boulanger',1),
('chocolatier',1),
('traiteur',1),
('chauffagiste',2),
('electricien',2),
('menuisier',2),
('plombier',2),
('bijoutier',3),
('couturier',3),
('ferronier',3),
('coiffeur',4),
('fleuriste',4),
('toiletteur',4),
('webdesign',4);


INSERT INTO artisan (nom, bio, ville, email, web, note, isTop, id_specialite) VALUES 

('Boucherie Dumont', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'Lyon','boucherie.dumond@gmail.com', NULL,4.5,FALSE,1),
('Au pain chaud', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'Montélimar','aupainchaud@hotmail.com', NULL,4.8,TRUE,2),
('Chocolaterie Labbé', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'Lyon','chocolaterie-labbe@gmail.com', 'https://chocolaterie-labbe.fr',4.9,TRUE,3),
('Traiteur Truchon', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'Lyon','contact@truchon-traiteur.fr', 'https://truchon-traiteur.fr',4.1,FALSE,4),
('Orville Salmons', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'Evian','o-salmons@live.com', NULL,5,TRUE,5),
('Mont Blanc Eléctricité', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'Chamonix','contact@mont-blanc-electricite.com', 'https://mont-blanc-electricite.com',4.5,FALSE,6),
('Boutot & fils', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'Bourg-en-bresse','boutot-menuiserie@gmail.com', 'https://boutot-menuiserie.com',4.7,FALSE,7),
('Vallis Bellemare', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'Vienne','v.bellemare@gmail.com', 'https://plomberie-bellemare.com',4,FALSE,8),
('Claude Quinn', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'Aix-les-bains','claude.quinn@gmail.com', NULL,4.2,FALSE,9),
('Amitee Lécuyer', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'Annecy','a.amitee@hotmail.com', 'https://lecuyer-couture.com',4.5,FALSE,10),
('Ernest Carignan', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'Le Puy-en-Velay','e-carigan@hotmail.com', NULL,5,FALSE,11),
('Royden Charbonneau', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'Saint-Priest','r.charbonneau@gmail.com', NULL,3.8,FALSE,12),
('Leala Dennis', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'Chambéry','l.dennos@hotmail.fr', 'https://coiffure-leala-chambery.fr',3.8,FALSE,12),
('C\'est sup\'hair', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'Romans-sur-Isère','sup-hair@gmail.com', 'https://sup-hair.fr',4.1,FALSE,12),
('Le monde des fleurs', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'Annonay','contact@le-monde-des-fleurs-annonay.fr', 'https://le-monde-des-fleurs-annonay.fr',4.6,FALSE,13),
('Valérie Laderoute', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'Valence','v-laredoute@gmail.com', NULL,4.5,FALSE,14),
('CM Graphisme', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. ', 'Valence','contact@cm-graphisme.com', 'https://cm-graphisme.com',4.4,FALSE,15);