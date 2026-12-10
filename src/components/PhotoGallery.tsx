import Reveal from "@/components/Reveal";
import SiteImage from "@/components/SiteImage";
import { GALLERY_STRIP } from "@/lib/gallery";

export default function PhotoGallery() {
  return (
    <section
      id="sfeer"
      className="section"
      aria-labelledby="gallery-heading"
    >
      <div className="container">
        <Reveal style={{ marginBottom: "var(--space-500)" }}>
          <span className="eyebrow">Op het veld</span>
          <h2 id="gallery-heading" className="heading-3" style={{ maxWidth: "14ch" }}>
            Sfeer van de trainingen
          </h2>
        </Reveal>

        <div className="photo-gallery">
          {GALLERY_STRIP.map((photo) => (
            <Reveal key={photo.src} className="photo-gallery__item">
              <SiteImage
                photo={photo}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 968px) 50vw, 33vw"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
