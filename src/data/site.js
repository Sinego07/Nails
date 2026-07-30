// Constantes centralisées du site. Aucune valeur en dur ailleurs.
export const site = {
  nom: 'RM Nails 07',
  baseline: 'Studio de beauté',
  signature: 'By Maeline',
  prenom: 'Maeline',
  metier: 'Prothésiste ongulaire',

  // Téléphone
  telephoneBrut: '+33640963794',
  telephoneFormate: '06 40 96 37 94',

  // Localisation
  adresse: "Hôtel Mas de l'Espare",
  ville: 'Les Vans',
  codePostal: '07140',
  adresseComplete: "Les Vans, Hôtel Mas de l'Espare",

  // Horaires
  horaires: 'Lundi au vendredi, 8h–12h / 13h–17h',

  // Réseaux & contact
  instagramHandle: '@rm.nails_07',
  instagramUrl: 'https://instagram.com/rm.nails_07',
  email: 'contact@rmnails07.fr',

  // Site
  urlSite: 'https://rmnails07.fr',

  // Cartes
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=H%C3%B4tel+Mas+de+l%27Espare+Les+Vans',
}

// Liens de navigation principaux
export const navLinks = [
  { label: 'Accueil', to: '/' },
  { label: 'Galerie', to: '/galerie' },
  { label: 'Tarifs', to: '/prestations-tarifs' },
  { label: 'À propos', to: '/a-propos' },
  { label: 'Contact', to: '/contact' },
]

export default site