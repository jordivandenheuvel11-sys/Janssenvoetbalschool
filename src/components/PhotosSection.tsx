import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { TRAINING_PHOTOS } from "@/lib/photos";

const PREVIEW = TRAINING_PHOTOS.slice(0, 6);

export default function PhotosSection() {
  return (
    <section className="section-block" aria-labelledby="fotos-heading">
      <div className="container">
        <Reveal>
          <div className="photo-section-head">
            <div className="measure">
              <p className="eyebrow">Foto&apos;s</p>
              <h2 id="fotos-heading" className="heading-3">
                Zo ziet een training eruit.
              </h2>
            </div>
            <Link href="/fotos" className="photo-more">
              Alle foto&apos;s
            </Link>
          </div>
        </Reveal>
        <ul className="photo-grid photo-grid-preview">
          {PREVIEW.map((photo, index) => (
            <li key={photo.src}>
              <Link href={`/fotos#foto-${index + 1}`} className="photo-card">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 700px) 50vw, 33vw"
                  quality={75}
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
