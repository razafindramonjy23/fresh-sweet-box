import type { GalleryPhoto } from "@/types";

/**
 * Photos de la section « En images », prises à la boutique.
 *
 * Fichiers optimisés et débarrassés de leurs métadonnées (position GPS
 * comprise) dans `public/images/photos/`. Aucune photo ne montre de visage :
 * pas d'accord de diffusion à demander.
 *
 * `wide` : la photo est en paysage, elle occupe deux colonnes de la mosaïque
 * sur grand écran. La mosaïque compte quatre colonnes : la somme des largeurs
 * (portrait = 1, `wide` = 2) doit rester un multiple de 4, sinon la dernière
 * rangée garde un trou. Aujourd'hui : 8 portraits + 2 paysages = 12.
 */
export const GALLERY: GalleryPhoto[] = [
  {
    src: "/images/photos/bols-partages.jpg",
    alt: "Cinq bols Fresh & Sweet Box tenus à bout de bras au-dessus de l'herbe : salades composées et salade de fruits",
    width: 1400,
    height: 1050,
    wide: true,
  },
  {
    src: "/images/photos/gobelet-arc-en-ciel.jpg",
    alt: "Gobelet de fruits en couches : pastèque, avocat, banane et raisin",
    width: 1050,
    height: 1400,
  },
  {
    src: "/images/photos/salade-sur-enseigne.jpg",
    alt: "Salade composée posée au centre de l'enseigne verte Fresh & Sweet Box",
    width: 1050,
    height: 1400,
  },
  {
    src: "/images/photos/trio-gobelets.jpg",
    alt: "Trois gobelets de fruits frais tenus côte à côte : mangue, pastèque, physalis",
    width: 1050,
    height: 1400,
  },
  {
    src: "/images/photos/salade-viande-grillee.jpg",
    alt: "Bol de salade sur fond rose : viande grillée, tomate, carotte râpée, œuf, chou rouge et pommes de terre",
    width: 1050,
    height: 1400,
  },
  {
    src: "/images/photos/bol-fruits-rose.jpg",
    alt: "Bol de fruits vu du dessus sur fond rose : pastèque, mangue, ananas, avocat, papaye, mandarine et menthe",
    width: 1400,
    height: 1050,
    wide: true,
  },
  {
    src: "/images/photos/gobelet-physalis.jpg",
    alt: "Gobelet de physalis, fraises, pomme et mandarine, surmonté de menthe",
    width: 1050,
    height: 1400,
  },
  {
    src: "/images/photos/bols-en-cercle.jpg",
    alt: "Six bols réunis en cercle sur l'herbe, vus du dessus",
    width: 1050,
    height: 1400,
  },
  {
    src: "/images/photos/salade-crevettes.jpg",
    alt: "Bol de salade sur l'herbe : crevettes sautées au sésame, tomates cerises, maïs, haricots verts, pommes de terre et oignon rouge",
    width: 1050,
    height: 1400,
  },
  {
    src: "/images/photos/gamme-sur-herbe.jpg",
    alt: "Toute la gamme vue du dessus sur l'enseigne verte : salades composées, bols et gobelets de fruits",
    width: 1050,
    height: 1400,
  },
];
