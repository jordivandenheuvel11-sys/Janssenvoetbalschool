import Image from "next/image";

const PRESS_URL =
  "https://omroepvenlo.nl/nieuws/artikel/jelte-janssen-19-heeft-zijn-eigen-voetbalschool";

export default function PressMentionSection() {
  return (
    <section className="press-strip" aria-label="In de media">
      <div className="container">
        <a
          href={PRESS_URL}
          className="press-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/press/omroep-venlo-light.svg"
            alt="Omroep Venlo"
            width={140}
            height={36}
            quality={75}
          />
          <div>
            <p className="caption-3">Gezien bij Omroep Venlo</p>
            <h2 className="title-3">Jelte Janssen (19) heeft zijn eigen voetbalschool</h2>
          </div>
        </a>
      </div>
    </section>
  );
}
