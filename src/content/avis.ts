/*
 * Avis clients et logos de la page Wan'Events (section « Avis », #avis).
 *
 * ⚠️ CONTENU PROVISOIRE : tout ce qui porte `placeholder: true` est un
 * exemple à remplacer par de vrais avis et de vrais logos (avec l'accord des
 * clients). Pour remplacer :
 *   1. Déposer le logo dans `public/OneEvent/avis/` (SVG ou PNG, fond
 *      transparent, ~240 px de large) et mettre son chemin dans `logo`.
 *   2. Remplacer le nom, le texte, etc., puis retirer `placeholder: true`.
 * Sans `logo`, le nom du client s'affiche en toutes lettres à la place.
 */

/**
 * Tant que c'est `true`, les exemples (`placeholder: true`) s'affichent sur le
 * site pour visualiser le design. Passer à `false` avant la mise en ligne :
 * seuls les vrais avis restent, et la section disparaît s'il n'y en a aucun.
 */
export const AFFICHER_EXEMPLES = true;

export type ClientLogo = {
  /** Nom du client (sert aussi de texte alternatif au logo). */
  name: string;
  /** Chemin du logo dans /public, ex. "/OneEvent/avis/mairie-pornic.svg". */
  logo?: string;
  /** Site du client (facultatif) : le logo devient un lien. */
  url?: string;
  placeholder?: boolean;
};

export type Avis = {
  /** Texte de l'avis, sans guillemets. */
  quote: string;
  /** Personne qui donne l'avis, ex. « Sophie M. ». */
  author: string;
  /** Fonction ou contexte, ex. « Responsable RH » ou « Mariage, juin 2025 ». */
  role?: string;
  /** Entreprise, mairie, association… */
  company?: string;
  /** Logo de l'entreprise, affiché à côté du nom. */
  logo?: string;
  /** Note sur 5 (affiche des étoiles). */
  rating?: number;
  /** Animation concernée, affichée en étiquette, ex. « Blind test ». */
  service?: string;
  placeholder?: boolean;
};

/** Bandeau « Ils nous font confiance ». */
export const CLIENT_LOGOS: ClientLogo[] = [
  { name: "Mairie", placeholder: true },
  { name: "Comité des fêtes", placeholder: true },
  { name: "Camping", placeholder: true },
  { name: "Entreprise", placeholder: true },
  { name: "Festival", placeholder: true },
  { name: "Association", placeholder: true },
  { name: "Office de tourisme", placeholder: true },
];

/** Cartes d'avis (3 ou 6 s'affichent au mieux sur ordinateur). */
export const AVIS: Avis[] = [
  {
    quote: "Une expérience incroyable pour notre équipe ! Marco a su créer une ambiance unique et fédératrice.",
    author: "Prénom N.",
    role: "Responsable RH",
    company: "Entreprise cliente",
    rating: 5,
    service: "Team building",
    placeholder: true,
  },
  {
    quote: "Le blind test organisé par Marco était parfaitement adapté à notre soirée d'entreprise. Un vrai succès !",
    author: "Prénom N.",
    role: "Soirée d'entreprise",
    company: "Entreprise cliente",
    rating: 5,
    service: "Blind test",
    placeholder: true,
  },
  {
    quote: "Les ateliers de percussion ont apporté une nouvelle dimension à notre événement. Merci Marco !",
    author: "Prénom N.",
    role: "Présidente",
    company: "Association cliente",
    rating: 5,
    service: "Percussions",
    placeholder: true,
  },
];

const keep = <T extends { placeholder?: boolean }>(items: T[]) =>
  AFFICHER_EXEMPLES ? items : items.filter((i) => !i.placeholder);

export const visibleLogos = keep(CLIENT_LOGOS);
export const visibleAvis = keep(AVIS);
export const hasAvisSection = visibleLogos.length > 0 || visibleAvis.length > 0;
