import Image from "next/image";
import styles from "@/concepts/c2/c2.module.css";
import { Nav } from "@/concepts/c2/Nav";
import { Reveal } from "@/concepts/c2/Reveal";
import { TaglineReveal } from "@/concepts/c2/TaglineReveal";
import { TrialForm } from "@/concepts/c2/TrialForm";
import {
  Arrow,
  Ball,
  Boot,
  Cone,
  Eye,
  Heart,
  Mail,
  Phone,
  Pin,
  Pitch,
  Stopwatch,
  Sun,
  Whistle,
} from "@/concepts/c2/Art";
import { PHOTOS } from "@/data/photos";
import { FAQ, GROUPS, PACKAGES, SESSION_STEPS, SITE } from "@/data/site";

const TRUST = [
  { Icon: Pitch, label: "Kleine groepjes" },
  { Icon: Stopwatch, label: "60 minuten per training" },
  { Icon: Eye, label: "Een trainer die meekijkt" },
  { Icon: Heart, label: "Veilige, rustige sfeer" },
];

const TEAM = [PHOTOS.p4009, PHOTOS.p4024, PHOTOS.p4038, PHOTOS.p4046];

const STEPS = [
  {
    title: "Vraag een proefles aan",
    text: "Laat je gegevens achter, bel of mail. We lezen elk bericht zelf en reageren zo snel mogelijk.",
  },
  {
    title: "Maak kennis op het veld",
    text: "We plannen samen een moment op Sportpark Theo Lommen. Je ziet de trainer, het veld en de aanpak.",
  },
  {
    title: "Kies in je eigen tempo",
    text: "Past het? Dan kies je een blok van 10 lessen, het jaarpakket van 40 lessen of een les 2 op 1.",
  },
];

const SESSION_ICONS = [Boot, Ball, Cone, Eye];

const CAROUSEL = [
  PHOTOS.p3603,
  PHOTOS.p3631,
  PHOTOS.p3722,
  PHOTOS.p3687,
  PHOTOS.p3789,
  PHOTOS.p3852,
  PHOTOS.p3894,
  PHOTOS.p3870,
  PHOTOS.p3942,
  PHOTOS.p3953,
];

export default function Concept2Page() {
  return (
    <>
      <a href="#inhoud" className={styles.skip}>
        Ga naar de inhoud
      </a>
      <Nav />

      <main id="inhoud">
        <section id="top" className={styles.hero}>
          <div className={styles.heroText}>
            <p className={styles["caption-3"]}>Voetbaltraining in Velden</p>
            <h1 className={styles.display}>Een trainer die je kind bij naam kent.</h1>
            <p className={`${styles["body-2"]} ${styles.heroLead}`}>
              Extra training naast de club, in kleine groepjes. Rustig uitgelegd, met veel balcontact en
              aandacht voor elke speler.
            </p>
            <div className={styles.heroActions}>
              <a href="#aanmelden" className={styles.btnLarge}>
                Proefles aanvragen
                <Arrow className={styles.btnIcon} />
              </a>
              <p className={styles["body-5"]}>Een pakket kies je pas na de proefles.</p>
            </div>
            <a href={SITE.press.url} className={styles.proof} target="_blank" rel="noopener noreferrer">
              Gezien bij {SITE.press.outlet}: “{SITE.press.title}”
            </a>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.sunDisc} aria-hidden="true" />
            <div className={styles.heroArch}>
              <Image
                src={PHOTOS.p4009.src}
                alt={PHOTOS.p4009.alt}
                width={PHOTOS.p4009.width}
                height={PHOTOS.p4009.height}
                sizes="(max-width: 1024px) 80vw, 480px"
                style={{ objectPosition: "50% 22%" }}
                fetchPriority="high"
                loading="eager"
              />
            </div>
            <div className={styles.heroChip}>
              <Whistle className={styles.chipIcon} />
              <span className={styles["body-4"]}>Je trainer op het veld</span>
            </div>
            <Sun className={`${styles.doodle} ${styles.doodleA}`} />
            <Heart className={`${styles.doodle} ${styles.doodleB}`} />
          </div>
        </section>

        <section className={styles.trust} aria-label="Waar je op kunt rekenen">
          <ul>
            {TRUST.map(({ Icon, label }) => (
              <li key={label}>
                <Icon className={styles.trustIcon} />
                <span className={styles["title-3"]}>{label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} id="trainers" aria-labelledby="trainers-kop">
          <Reveal className={styles.sectionHead}>
            <p className={styles["caption-3"]}>De trainers</p>
            <h2 id="trainers-kop" className={styles["heading-1"]}>
              Ontmoet de mensen op het veld.
            </h2>
            <p className={`${styles["body-2"]} ${styles.lead}`}>
              Jelte, Rik en Wout trainen mee. Je kind wordt niet een nummer in een lange rij, maar een speler
              met een naam, een mening en een eigen manier van leren.
            </p>
          </Reveal>
          <ul className={styles.team}>
            {TEAM.map((p, i) => (
              <Reveal as="li" key={p.src} delay={i * 80} className={styles.member}>
                <div className={styles.memberArch}>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    sizes="(max-width: 768px) 46vw, 270px"
                    style={{ objectPosition: "50% 22%" }}
                  />
                </div>
                <p className={styles["title-2"]}>Trainer</p>
              </Reveal>
            ))}
          </ul>

          <Reveal className={styles.story}>
            <div className={styles.storyImg}>
              <Image
                src={PHOTOS.p3572.src}
                alt={PHOTOS.p3572.alt}
                width={PHOTOS.p3572.width}
                height={PHOTOS.p3572.height}
                sizes="(max-width: 768px) 100vw, 420px"
                style={{ objectPosition: "50% 30%" }}
              />
            </div>
            <div className={styles.storyText}>
              <h3 className={styles["heading-3"]}>Het verhaal van de school</h3>
              <p className={styles["body-3"]}>
                Jelte Janssen gaf jarenlang jeugdtraining bij IVO Velden. Hij miste iets wat in een grote
                clubgroep vaak ontbreekt: echte aandacht per speler. Daarom startte hij Janssen
                Voetbalschool. Extra training naast de club, in kleine groepjes, waarin je merkt dat je
                vooruitgaat.
              </p>
              <p className={styles["body-3"]}>
                {SITE.press.outlet} schreef over de school. Samen met Rik en Wout geeft Jelte de trainingen, in
                kleine groepen. Naast de school is Jelte hoofdtrainer van FCV JO15-1 en assistent bij de
                jeugd van VVV-Venlo. Die ervaring gaat mee naar elke training.
              </p>
              <p className={styles["body-1"]}>
                Wij vinden dat elk kind uit de regio Venlo het verdient om met plezier en zelfvertrouwen op
                het veld te staan.
              </p>
            </div>
          </Reveal>
        </section>

        <section className={styles.taglineSection} aria-label="Waar we in geloven">
          <TaglineReveal text="Vertrouwen groeit op het veld, één bal tegelijk. En het begint bij iemand die écht kijkt." />
        </section>

        <section className={styles.section} id="zo-werkt-het" aria-labelledby="stappen-kop">
          <div className={styles.how}>
            <div>
              <Reveal className={styles.sectionHead}>
                <p className={styles["caption-3"]}>Voor ouders</p>
                <h2 id="stappen-kop" className={styles["heading-1"]}>
                  Zo werkt het.
                </h2>
              </Reveal>
              <ol className={styles.steps}>
                {STEPS.map((s, i) => (
                  <Reveal as="li" key={s.title} delay={i * 90} className={styles.step}>
                    <span className={styles.stepNum} aria-hidden="true">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className={styles["heading-5"]}>{s.title}</h3>
                      <p className={styles["body-3"]}>{s.text}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>
              <a href="#aanmelden" className={styles.btnLarge}>
                Proefles aanvragen
                <Arrow className={styles.btnIcon} />
              </a>
            </div>
            <Reveal className={styles.howImg}>
              <Image
                src={PHOTOS.p3620.src}
                alt={PHOTOS.p3620.alt}
                width={PHOTOS.p3620.width}
                height={PHOTOS.p3620.height}
                sizes="(max-width: 1024px) 80vw, 460px"
                style={{ objectPosition: "50% 40%" }}
              />
            </Reveal>
          </div>

          <Reveal className={styles.session}>
            <h3 className={styles["heading-3"]}>Zestig minuten, vier momenten</h3>
            <ol className={styles.sessionList}>
              {SESSION_STEPS.map((s, i) => {
                const Icon = SESSION_ICONS[i];
                return (
                  <li key={s}>
                    <Icon className={styles.sessionIcon} />
                    <span className={styles["body-1"]}>{s}</span>
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </section>

        <section className={styles.section} id="aanbod" aria-labelledby="aanbod-kop">
          <Reveal className={styles.sectionHead}>
            <p className={styles["caption-3"]}>Voor wie</p>
            <h2 id="aanbod-kop" className={styles["heading-1"]}>
              Er is een plek voor elke speler.
            </h2>
          </Reveal>
          <div className={styles.cards}>
            <Reveal as="article" className={styles.card}>
              <div className={styles.cardImg}>
                <Image
                  src={PHOTOS.p3591.src}
                  alt={PHOTOS.p3591.alt}
                  width={PHOTOS.p3591.width}
                  height={PHOTOS.p3591.height}
                  sizes="(max-width: 768px) 100vw, 520px"
                  style={{ objectPosition: "50% 55%" }}
                />
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles["heading-4"]}>Jeugd naast de club</h3>
                <p className={styles["body-3"]}>
                  Voor spelers die al bij een club voetballen en extra willen werken aan aannemen, dribbelen,
                  passen, schieten en keuzes maken onder druk. Je club blijft de basis.
                </p>
              </div>
            </Reveal>
            <Reveal as="article" delay={100} className={styles.card}>
              <div className={styles.cardImg}>
                <Image
                  src={PHOTOS.p3566.src}
                  alt={PHOTOS.p3566.alt}
                  width={PHOTOS.p3566.width}
                  height={PHOTOS.p3566.height}
                  sizes="(max-width: 768px) 100vw, 520px"
                  style={{ objectPosition: "50% 70%" }}
                />
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles["heading-4"]}>Mini Voetbalschool</h3>
                <p className={styles["body-3"]}>
                  Voor kinderen van 3 t/m 5 jaar, samen met een ouder in de sportzaal. Plezier eerst:
                  spelen, bewegen en wennen aan de bal. Vraag naar de actuele startdatum.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className={styles.carousel} aria-label="Sfeerfoto's van de trainingen">
          <div className={styles.carouselHead}>
            <h2 className={styles["heading-3"]}>Een kijkje op het veld</h2>
            <p className={styles["body-5"]}>Veeg of scroll door de foto’s.</p>
          </div>
          <ul className={styles.carouselTrack} tabIndex={0} aria-label="Fotoband, scrol horizontaal">
            {CAROUSEL.map((p) => (
              <li key={p.src}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  sizes="280px"
                  loading="lazy"
                />
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} id="pakketten" aria-labelledby="pakketten-kop">
          <Reveal className={styles.sectionHead}>
            <p className={styles["caption-3"]}>Pakketten</p>
            <h2 id="pakketten-kop" className={styles["heading-1"]}>
              Duidelijke prijzen, zonder kleine lettertjes.
            </h2>
          </Reveal>
          <ul className={styles.packages}>
            {PACKAGES.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 90} className={`${styles.package} ${p.popular ? styles.packagePop : ""}`}>
                {p.popular && <span className={styles.tag}>Meest gekozen</span>}
                <h3 className={styles["heading-5"]}>{p.name}</h3>
                <p className={styles.price}>
                  <span>€{p.price}</span>
                  <span className={styles["body-5"]}>{p.unit}</span>
                </p>
                <p className={styles["body-3"]}>{p.note}</p>
              </Reveal>
            ))}
          </ul>
        </section>

        <section className={styles.when} id="tijden" aria-labelledby="tijden-kop">
          <div className={styles.whenInner}>
            <Reveal className={styles.sectionHead}>
              <p className={styles["caption-3"]}>Wanneer en waar</p>
              <h2 id="tijden-kop" className={styles["heading-1"]}>
                Doordeweeks, na school.
              </h2>
              <p className={`${styles["body-2"]} ${styles.lead}`}>
                We trainen op werkdagen in drie groepen. Op welke dagen precies, hoor je bij je proefles.
              </p>
            </Reveal>
            <ul className={styles.groups}>
              {GROUPS.map((g, i) => (
                <Reveal as="li" key={g.name} delay={i * 80} className={styles.group}>
                  <span className={styles["caption-3"]}>{g.name}</span>
                  <span className={styles["heading-4"]}>{g.time}</span>
                </Reveal>
              ))}
            </ul>
            <Reveal className={styles.place}>
              <Pin className={styles.placeIcon} />
              <div>
                <p className={styles["title-1"]}>{SITE.venue}</p>
                <p className={styles["body-3"]}>
                  {SITE.street}, {SITE.postalCode} {SITE.city}. Kunstgras, goed bereikbaar vanuit Venlo,
                  Blerick en Tegelen.
                </p>
                <a href={SITE.mapsUrl} className={styles.textLink} target="_blank" rel="noopener noreferrer">
                  Open de route in Google Maps
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className={styles.section} id="vragen" aria-labelledby="vragen-kop">
          <div className={styles.faqWrap}>
            <Reveal className={styles.sectionHead}>
              <p className={styles["caption-3"]}>Vragen van ouders</p>
              <h2 id="vragen-kop" className={styles["heading-1"]}>
                Twijfels? Dat snappen we.
              </h2>
              <p className={`${styles["body-2"]} ${styles.lead}`}>
                Staat je vraag er niet bij? Bel of mail gerust, dan krijg je antwoord van een echt mens.
              </p>
            </Reveal>
            <div className={styles.faq}>
              {FAQ.map((item) => (
                <details key={item.q} className={styles.faqItem}>
                  <summary>
                    <span className={styles["title-2"]}>{item.q}</span>
                    <span className={styles.faqPlus} aria-hidden="true" />
                  </summary>
                  <p className={styles["body-3"]}>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.final} id="aanmelden" aria-labelledby="aanmelden-kop">
          <div className={styles.finalInner}>
            <Reveal className={styles.finalText}>
              <h2 id="aanmelden-kop" className={styles["heading-1"]}>
                Kom eens kijken. We zijn benieuwd naar je.
              </h2>
              <p className={`${styles["body-2"]} ${styles.lead}`}>
                Vraag een proefles aan en we plannen samen een moment. Je zit nergens aan vast: een pakket
                kies je pas als je de aanpak hebt ervaren.
              </p>
              <ul className={styles.contactList}>
                <li>
                  <Phone className={styles.contactIcon} />
                  <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>
                </li>
                <li>
                  <Mail className={styles.contactIcon} />
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </li>
              </ul>
            </Reveal>
            <Reveal className={styles.finalForm} delay={80}>
              <TrialForm />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <Image src="/logo.webp" alt="Logo van Janssen Voetbalschool" width={186} height={192} className={styles.footerLogo} />
            <p className={styles["body-4"]}>Trainen op jouw niveau.</p>
          </div>
          <div>
            <p className={styles["title-4"]}>Contact</p>
            <p className={styles["body-5"]}>
              {SITE.venue}
              <br />
              {SITE.street}
              <br />
              {SITE.postalCode} {SITE.city}
              <br />
              <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>
              <br />
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </p>
          </div>
          <div>
            <p className={styles["title-4"]}>Volg ons</p>
            <p className={styles["body-5"]}>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
              <br />
              <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer">
                TikTok
              </a>
              <br />
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </p>
          </div>
        </div>
        <p className={`${styles["caption-4"]} ${styles.legal}`}>
          © {new Date().getFullYear()} Janssen Voetbalschool. KvK {SITE.kvk}.
        </p>
      </footer>
    </>
  );
}
