"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { TrainingPhoto } from "@/lib/photos";

type PhotoGridProps = {
  photos: TrainingPhoto[];
};

export default function PhotoGrid({ photos }: PhotoGridProps) {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active === null) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    }
  }, [active]);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActive((current) => (current === null ? current : (current + 1) % photos.length));
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActive((current) =>
          current === null ? current : (current - 1 + photos.length) % photos.length,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, photos.length]);

  const photo = active === null ? null : photos[active];

  return (
    <>
      <ul className="photo-grid">
        {photos.map((item, index) => (
          <li key={item.src} id={`foto-${index + 1}`}>
            <button
              type="button"
              className={`photo-card${item.width > item.height ? " is-wide" : ""}`}
              onClick={() => setActive(index)}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 700px) 50vw, 33vw"
                quality={75}
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="photo-dialog"
        aria-label={photo?.alt ?? "Foto"}
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setActive(null);
        }}
      >
        {photo ? (
          <div className="photo-dialog-body">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              quality={75}
              sizes="(max-width: 760px) 92vw, 720px"
              className="photo-dialog-image"
              style={{ width: "auto", height: "auto" }}
            />
            <div className="photo-dialog-bar">
              <button
                type="button"
                className="photo-dialog-nav"
                onClick={() =>
                  setActive((current) =>
                    current === null ? current : (current - 1 + photos.length) % photos.length,
                  )
                }
              >
                Vorige
              </button>
              <button ref={closeRef} type="button" className="photo-dialog-nav" onClick={() => setActive(null)}>
                Sluiten
              </button>
              <button
                type="button"
                className="photo-dialog-nav"
                onClick={() =>
                  setActive((current) => (current === null ? current : (current + 1) % photos.length))
                }
              >
                Volgende
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
