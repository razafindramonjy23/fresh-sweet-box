/** Une photo de la section « En images ». */
export type GalleryPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Photo en paysage : deux colonnes dans la mosaïque. */
  wide?: boolean;
};
