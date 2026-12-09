import Image from "next/image";
import Reveal from "@/components/Reveal";

const ARTICLE_URL =
  "https://omroepvenlo.nl/nieuws/artikel/jelte-janssen-19-heeft-zijn-eigen-voetbalschool";

export default function PressMentionSection() {
  return (
    <section className="press-strip" aria-label="Gezien bij Omroep Venlo">
      <div className="container">
        <Reveal>
          <a className="press-link" href={ARTICLE_URL} target="_blank" rel="noopener noreferrer">
            <img src="/press/omroep-venlo-dark.svg" alt="Omroep Venlo" width={140} height={30} />
            <span>
              <p className="caption-3 eyebrow" style={{ marginBottom: 4 }}>
                Gezien bij Omroep Venlo
              </p>
              <h2 className="title-2">Jelte Janssen (19) heeft zijn eigen voetbalschool</h2>
              <span className="text-link caption-3">Lees het artikel</span>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
