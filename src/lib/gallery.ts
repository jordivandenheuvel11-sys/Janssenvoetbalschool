/** Real training photos for homepage and content pages. */

export type GalleryPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** CSS object-position for thoughtful cropping */
  objectPosition?: string;
};

export const GALLERY = {
  huddle: {
    src: "/gallery/g1.jpg",
    width: 1200,
    height: 800,
    alt: "Trainer en jeugdspelers in een huddle op het kunstgrasveld bij Janssen Voetbalschool",
    objectPosition: "center 40%",
  },
  waiting: {
    src: "/gallery/g2.jpg",
    width: 737,
    height: 1200,
    alt: "Jonge speler met bal aan zijn voeten, klaar voor training op Sportpark Theo Lommen",
    objectPosition: "center 20%",
  },
  confident: {
    src: "/gallery/g3.jpg",
    width: 800,
    height: 1200,
    alt: "Jeugdspeler met voet op de bal tijdens individuele techniektraining in Velden",
    objectPosition: "center center",
  },
  action: {
    src: "/gallery/g4.jpg",
    width: 1200,
    height: 800,
    alt: "Jonge spelers in actie met trainingshesjes tijdens een sessie van Janssen Voetbalschool",
    objectPosition: "35% center",
  },
  skill: {
    src: "/gallery/g5.jpg",
    width: 750,
    height: 1200,
    alt: "Jeugdspeler werkt aan baltechniek met meerdere Derbystar ballen op het veld",
    objectPosition: "center 25%",
  },
  balls: {
    src: "/gallery/g6.jpg",
    width: 1200,
    height: 800,
    alt: "Trainingsballen klaar op het kunstgrasveld bij Janssen Voetbalschool",
    objectPosition: "center center",
  },
} as const satisfies Record<string, GalleryPhoto>;

export const GALLERY_STRIP: GalleryPhoto[] = [
  GALLERY.huddle,
  GALLERY.skill,
  GALLERY.action,
  GALLERY.confident,
  GALLERY.waiting,
  GALLERY.balls,
];
