import type { MenuItem } from "@/types";

/**
 * Mots du bandeau défilant, sous le hero.
 *
 * Rien d'inventé : tous reprennent du vocabulaire déjà présent dans la marque
 * — la tagline (« Bar à salade, jus et desserts à emporter »), le bandeau du
 * haut et le logo (« BAR À SALADE · JUS · DESSERT »).
 *
 * La bande boucle en continu : cinq entrées suffisent à remplir un écran
 * large sans que la répétition se remarque.
 */
export const TICKER_WORDS: string[] = [
  "Fruits choisis avec soin",
  "Salades fraîches",
  "Jus & milkshakes",
  "Desserts",
  "À emporter",
];

/**
 * Cartes de la section « Les envies du jour ».
 *
 * Les quatre familles du logo (« BAR À SALADE · JUS · DESSERT »), les fruits
 * ayant leur propre carte. Les textes ne décrivent que ce que montrent les
 * photos de la boutique (`public/images/photos/`) : rien d'inventé.
 *
 * L'ordre alterne les fonds — vert, pêche, rose, vert — pour qu'en grille de
 * deux colonnes, deux cartes voisines n'aient jamais la même couleur.
 */
export const MENU_ITEMS: MenuItem[] = [
  {
    theme: "salad",
    number: "01 / LE FRAIS",
    image: "/images/photos/salade-composee.jpg",
    title: "Salades composées",
    text: "Œufs, crudités, maïs, chou rouge et viande grillée, dans un bol généreux.",
    linkLabel: "Commander une salade",
  },
  {
    theme: "fruit",
    number: "02 / LE FRUITÉ",
    image: "/images/photos/bol-fruits.jpg",
    title: "Bols & gobelets de fruits",
    text: "Fraises, raisin, pomme, mangue : des fruits coupés, relevés d'une feuille de menthe.",
    linkLabel: "Commander des fruits",
  },
  {
    theme: "juice",
    number: "03 / À SIROTER",
    image: "/images/milkshake.jpg",
    title: "Jus & milkshakes",
    text: "Des mélanges fruités et des boissons gourmandes à emporter.",
    linkLabel: "Commander une boisson",
  },
  {
    theme: "salad",
    number: "04 / LA DOUCEUR",
    image: "/images/photos/dessert-banane-chocolat.jpg",
    title: "Desserts",
    text: "Banane, fraises, chocolat, flocons d'avoine et graines de chia sur une base crémeuse.",
    linkLabel: "Commander un dessert",
  },
];
