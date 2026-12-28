

export const pagesHeader = [
  {
    path: "/liste",
    title: "alimentation"
  },
  {
    path: "/liste",
    title: "bâtiments"
  },
  {
    path: "/liste",
    title: "fabrication"
  },
  {
    path: "/liste",
    title: "services"
  }

];

export const pagesFooter = [
  {
    path: "/accessibilite",
    title: "Accessibilité"
  },
  {
    path: "/cookies",
    title: "Cookies"
  },
  {
    path: "/mentions",
    title: "Mentions Légales"
  },
  {
    path: "/rgpd",
    title: "RGPD"
  }

];

export const threeCrafstmen = [
  {
    nom: "Boucherie Dumont",
    note: 4.5,
    specialite: "boucher",
    ville: "Lyon",
    map: "https://www.google.com/maps",
    page: "/artisan",
    propos: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. "

  },
  {
    nom: "Au pain chaud",
    note: 4.8,
    specialite: "boulanger",
    ville: "Montélimar",
    map: "https://www.google.com/maps",
    page: "/artisan",
    propos: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. "

  },
  {
    nom: "Chocolaterie Labbé",
    note: 4.9,
    specialite: "chocolatier",
    ville: "Lyon",
    map: "https://www.google.com/maps",
    page: "/artisan",
    propos: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus eleifend ante sem, id volutpat massa fermentum nec. Praesent volutpat scelerisque mauris, quis sollicitudin tellus sollicitudin. "

  },

];

export const craftsmenList = [
  {
    nom: "Boucherie Dumont",
    note: 4.5,
    specialite: "boucher",
    ville: "Lyon",
    map: "https://www.google.com/maps",
    page: "/liste",

  },
  {
    nom: "Au pain chaud",
    note: 4.8,
    specialite: "boulanger",
    ville: "Montélimar",
    map: "https://www.google.com/maps",
    page: "/liste",


  },
  {
    nom: "Chocolaterie Labbé",
    note: 4.9,
    specialite: "chocolatier",
    ville: "Lyon",
    map: "https://www.google.com/maps",
    page: "/liste",


  },
  {
    nom: "Boucherie Dumont",
    note: 4.5,
    specialite: "boucher",
    ville: "Lyon",
    map: "https://www.google.com/maps",
    page: "/liste",

  },
  {
    nom: "Au pain chaud",
    note: 4.8,
    specialite: "boulanger",
    ville: "Montélimar",
    map: "https://www.google.com/maps",
    page: "/liste",


  },
  {
    nom: "Chocolaterie Labbé",
    note: 4.9,
    specialite: "chocolatier",
    ville: "Lyon",
    map: "https://www.google.com/maps",
    page: "/liste",


  },
  {
    nom: "Boucherie Dumont",
    note: 4.5,
    specialite: "boucher",
    ville: "Lyon",
    map: "https://www.google.com/maps",
    page: "/liste",

  },
  {
    nom: "Au pain chaud",
    note: 4.8,
    specialite: "boulanger",
    ville: "Montélimar",
    map: "https://www.google.com/maps",
    page: "/liste",


  },
  {
    nom: "Chocolaterie Labbé",
    note: 4.9,
    specialite: "chocolatier",
    ville: "Lyon",
    map: "https://www.google.com/maps",
    page: "/liste",


  },


];

export async function getData () {
  return threeCrafstmen;
}