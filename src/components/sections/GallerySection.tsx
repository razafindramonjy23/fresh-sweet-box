import Image from "next/image";
import { Reveal, Stagger, StaggerItem, WordReveal } from "@/components/motion";
import { SwipeDots } from "@/components/ui/SwipeDots";
import { GALLERY, INSTAGRAM } from "@/content";
import { cn } from "@/lib/utils/cn";

/**
 * Section « En images » : les vraies photos de la boutique.
 *
 * Deux mises en page pour le même balisage :
 *
 * - **≥ 768 px** : mosaïque de quatre colonnes. Les photos en portrait
 *   occupent deux rangées, celles en paysage (`wide`) un carré de deux sur
 *   deux. `grid-flow-dense` bouche les trous que laisserait l'ordre.
 * - **< 768 px** : rangée à balayer (`.swipe-row`), comme la carte et les
 *   avis, chaque photo au format 4/5.
 *
 * Elle se termine sur Instagram, où sont publiées les suivantes.
 */
export function GallerySection() {
  if (GALLERY.length === 0) return null;

  return (
    <section
      className="shell section"
      id="images"
      aria-labelledby="images-titre"
    >
      <Stagger className="section-head">
        <StaggerItem>
          <p className="eyebrow">En images</p>
          <h2 id="images-titre">
            <WordReveal text="Des couleurs plein les bols" />
          </h2>
        </StaggerItem>
        <StaggerItem as="p">
          Préparés le jour même, photographiés juste avant de partir : voici ce
          qui vous attend au comptoir.
        </StaggerItem>
      </Stagger>

      <Stagger
        id="images-rangee"
        as="ul"
        className="swipe-row m-0 grid list-none grid-cols-4 grid-flow-dense auto-rows-[clamp(130px,15vw,210px)] gap-3 p-0 lg:gap-4"
        gap={0.06}
      >
        {GALLERY.map((photo) => (
          <StaggerItem
            key={photo.src}
            as="li"
            className={cn(
              "group relative overflow-hidden rounded-[22px] bg-leaf max-md:aspect-4/5",
              photo.wide ? "md:col-span-2 md:row-span-2" : "md:row-span-2",
            )}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              /* Une photo et demie à l'écran sur téléphone ; une ou deux
                 colonnes sur quatre au-delà. */
              sizes={
                photo.wide
                  ? "(max-width: 767px) 84vw, (max-width: 1320px) 50vw, 600px"
                  : "(max-width: 767px) 84vw, (max-width: 1320px) 25vw, 300px"
              }
              className="object-cover transition-transform duration-700 ease-brand group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </StaggerItem>
        ))}
      </Stagger>
      <SwipeDots target="images-rangee" count={GALLERY.length} label="Photos" />

      {/* Lien externe : `target` + `rel`, ce que `ArrowButton` ne gère pas. */}
      <Reveal className="mt-[clamp(28px,4vw,42px)] text-center">
        <a
          href={INSTAGRAM.url}
          target="_blank"
          rel="noopener noreferrer"
          data-haptic="tap"
          data-magnetic=""
          data-press=""
          className="btn-sweep group inline-flex items-center gap-2.5 rounded-full border border-deep/20 px-6 py-3.5 text-[15px] font-semibold text-deep hover:border-deep hover:text-cream"
        >
          Plus de photos sur Instagram
          <span aria-hidden="true" className="hover-arrow">
            →
          </span>
        </a>
      </Reveal>
    </section>
  );
}
