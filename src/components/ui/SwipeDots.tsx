"use client";

import { useEffect, useState } from "react";
import { haptic } from "@/lib/haptics";

type Props = {
  /** `id` de la rangée `.swipe-row` à suivre. */
  target: string;
  /** Nombre de cartes de la rangée. */
  count: number;
  /** Nom de la rangée, lu par les lecteurs d'écran : « Carte 2 sur 3 ». */
  label: string;
};

/**
 * Points de pagination d'une rangée à balayer (mobile uniquement).
 *
 * La rangée elle-même est un simple `overflow-x` aimanté en CSS : ce
 * composant ne fait que lire sa position pour allumer le bon point, et
 * ramène à une carte quand on touche un point. Au-delà de 767 px la rangée
 * redevient une grille et les points sont masqués par le CSS.
 *
 * Retour haptique : un cran (`tick`) quand une NOUVELLE carte se cale. On
 * écoute `scrollend` et non `scroll`, sinon le téléphone vibrerait au milieu
 * du geste, avant l'arrêt. Sans `scrollend` (Safari ancien), pas de cran,
 * rien d'autre ne change. Un point touché déclenche le même cran à l'arrivée :
 * le point lui-même ne vibre donc pas, pour ne pas vibrer deux fois.
 */
export function SwipeDots({ target, count, label }: Props) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const row = document.getElementById(target);
    if (!row) return;

    const current = () => {
      const first = row.firstElementChild as HTMLElement | null;
      if (!first) return 0;
      const step =
        first.offsetWidth + parseFloat(getComputedStyle(row).columnGap || "0");
      const max = row.scrollWidth - row.clientWidth;
      // En butée à droite, la dernière carte peut ne pas atteindre le bord
      // gauche : on allume quand même le dernier point.
      const index =
        row.scrollLeft >= max - 4
          ? count - 1
          : Math.round(row.scrollLeft / Math.max(step, 1));
      return Math.min(count - 1, Math.max(0, index));
    };

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setActive(current()));
    };

    /* Carte sur laquelle le dernier cran a été donné : revenir sur la même
       carte après un geste avorté ne vibre pas. */
    let settled = current();
    const onSettle = () => {
      const index = current();
      if (index === settled) return;
      settled = index;
      haptic("tick");
    };

    row.addEventListener("scroll", update, { passive: true });
    row.addEventListener("scrollend", onSettle);
    return () => {
      cancelAnimationFrame(frame);
      row.removeEventListener("scroll", update);
      row.removeEventListener("scrollend", onSettle);
    };
  }, [target, count]);

  const goTo = (index: number) => {
    const row = document.getElementById(target);
    const card = row?.children[index] as HTMLElement | undefined;
    if (!row || !card) return;
    row.scrollTo({
      // `.swipe-row` est positionnée : `offsetLeft` se mesure depuis elle.
      left:
        card.offsetLeft -
        parseFloat(getComputedStyle(row).scrollPaddingLeft || "0"),
      behavior: "smooth",
    });
  };

  return (
    <div className="swipe-dots" role="group" aria-label={label}>
      {Array.from({ length: count }, (_, index) => (
        <button
          key={index}
          type="button"
          className="swipe-dots__dot"
          aria-label={`${label} : ${index + 1} sur ${count}`}
          aria-current={index === active || undefined}
          onClick={() => goTo(index)}
        />
      ))}
    </div>
  );
}
