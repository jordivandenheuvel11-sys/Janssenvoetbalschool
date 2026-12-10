import Image from "next/image";
import styles from "@/concepts/c1/c1.module.css";
import { Nav } from "@/concepts/c1/Nav";
import { Reveal } from "@/concepts/c1/Reveal";
import { TaglineReveal } from "@/concepts/c1/TaglineReveal";
import { TrialForm } from "@/concepts/c1/TrialForm";
import {
  Arrow,
  Ball,
  BallFriend,
  Boot,
  Cone,
  Mail,
  Phone,
  Pin,
  Pitch,
  Smile,
  Star,
  Stopwatch,
  Whistle,
} from "@/concepts/c1/Art";
import { CUTOUTS, PHOTOS } from "@/data/photos";
import { FAQ, GROUPS, PACKAGES, SESSION_STEPS, SITE } from "@/data/site";

const STRIP = [
  PHOTOS.p3566,
  PHOTOS.p3593,
  PHOTOS.p3631,
  PHOTOS.p3789,
  PHOTOS.p3837,
  PHOTOS.p3687,
  PHOTOS.p3894,
  PHOTOS.p3722,
  PHOTOS.p3942,
  PHOTOS.p3758,
];

const WHY = [
  {
    Icon: Pitch,
    title: "Een klein groepje",
    text: "Je verdwijnt niet in de massa. De trainer ziet elke aanname, elke dribbel en elke twijfel.",
  },
  {
    Icon: Stopwatch,
    title: "Zestig minuten focus",
    text: "Warming up, techniek, toepassen en een korte evaluatie. Elke keer met een duidelijk doel.",
  },
  {
    Icon: Whistle,
    title: "Feedback die blijft hangen",
    text: "Duidelijke uitleg, veel balcontact en bijsturen waar het nodig is, ook als het even niet lukt.",
  },
  {
    Icon: Smile,
    title: "Serieus, maar gezellig",
    text: "Een veilige sfeer waarin fouten maken mag. Zo groeit zelfvertrouwen vanzelf mee.",
  },
];

const STEPS = [
  {
    title: "Vraag een proefles aan",
    text: "Vul het formulier in, bel of mail. We reageren zo snel mogelijk.",
  },
  {
    title: "Kom langs in Velden",
    text: "We plannen samen een moment op Sportpark Theo Lommen. Neem de voetbalschoenen mee.",
  },
  {
    title: "Kies wat bij je past",
    text: "Een blok van 10 lessen, het jaarpakket van 40 lessen of een les 2 op 1.",
  },
];

const TEAM = [PHOTOS.p4009, PHOTOS.p4024, PHOTOS.p4038, PHOTOS.p4046];

export default function Concept1Page() {
  return (
    <>
      <a href="#inhoud" className={styles.skip}>
        Ga naar de inhoud
      </a>
      <Nav />

      <main id="inhoud">
        <section id="top" className={styles.hero}>
          <div className={styles.heroInner}>
            <h1 className={styles.display}>
              Laat de bal
              <br />
              maar rollen.
            </h1>
            <p className={`${styles["body-2"]} ${styles.heroLead}`}>
              Extra voetbaltraining naast je club, in kleine groepjes op Sportpark Theo Lommen in
              Velden. Met een trainer die echt meekijkt.
            </p>
            <a href="#aanmelden" className={styles.btnLarge}>
              Proefles aanvragen
              <Arrow className={styles.btnIcon} />
            </a>
            <a href={SITE.press.url} className={styles.proof} target="_blank" rel="noopener noreferrer">
              <Star className={styles.proofIcon} />
              <span>
                Gezien bij {SITE.press.outlet}: “{SITE.press.title}”
              </span>
            </a>
          </div>

          <div className={styles.heroVisual} aria-hidden={false}>
            <div className={styles.heroCircle} />
            <div className={styles.heroRing} aria-hidden="true" />
            <Image
              src={CUTOUTS.c3603.src}
              alt={CUTOUTS.c3603.alt}
              width={CUTOUTS.c3603.width}
              height={CUTOUTS.c3603.height}
              sizes="(max-width: 768px) 60vw, 420px"
              className={styles.heroKid}
              fetchPriority="high"
              loading="eager"
            />
            <BallFriend className={`${styles.doodle} ${styles.doodleA}`} />
            <Whistle className={`${styles.doodle} ${styles.doodleB}`} />
            <Cone className={`${styles.doodle} ${styles.doodleC}`} />
            <Star className={`${styles.doodle} ${styles.doodleD}`} />
          </div>
        </section>

        <section className={styles.strip} aria-label="Sfeerfoto's van de trainingen">
          <div className={styles.stripTrack}>
            {[0, 1].map((copy) => (
              <ul key={copy} className={styles.stripList} aria-hidden={copy === 1 ? true : undefined}>
                {STRIP.map((p, i) => (
                  <li key={`${copy}-${i}`}>
                    <Image
                      src={p.src}
                      alt={copy === 0 ? p.alt : ""}
                      width={p.width}
                      height={p.height}
                      sizes="240px"
                      loading="lazy"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </section>

        <section className={styles.section} id="waarom" aria-labelledby="waarom-kop">
          <Reveal>
            <div className={styles.split}>
              <h2 id="waarom-kop" className={styles["heading-1"]}>
                Klein groepje.
                <br />
                Grote stappen.
              </h2>
              <p className={`${styles["body-2"]} ${styles.lead}`}>
                Je club blijft de basis. Bij ons werk je daarnaast aan wat jij wilt verbeteren: aannemen,
                dribbelen, passen, schieten en slim kiezen onder druk.
              </p>
            </div>
          </Reveal>
          <ul className={styles.whyGrid}>
            {WHY.map(({ Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 80} className={styles.whyItem}>
                <Icon className={styles.whyIcon} />
                <h3 className={styles["heading-5"]}>{title}</h3>
                <p className={styles["body-3"]}>{text}</p>
              </Reveal>
            ))}
          </ul>
        </section>

        <section className={styles.taglineSection} aria-label="Waar we in geloven">
          <TaglineReveal text="Goede voetballers verdwijnen niet in de massa. Ze groeien waar iemand echt meekijkt." />
        </section>

        <section className={styles.section} id="aanbod" aria-labelledby="aanbod-kop">
          <Reveal>
            <h2 id="aanbod-kop" className={styles["heading-1"]}>
              Wie spelen er mee?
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
                <Boot className={styles.cardIcon} />
                <h3 className={styles["heading-3"]}>Jeugd naast de club</h3>
                <p className={styles["body-3"]}>
                  Je speelt al bij een club en wilt extra werken aan sneller handelen, sterker zijn in 1
                  tegen 1 en meer zelfvertrouwen in de wedstrijd. Jeugdspelers komen uit heel Limburg.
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
                <Ball className={styles.cardIcon} />
                <h3 className={styles["heading-3"]}>Mini Voetbalschool</h3>
                <p className={styles["body-3"]}>
                  Voor kinderen van 3 t/m 5 jaar, samen met een ouder in de sportzaal. Plezier eerst:
                  spelen, bewegen en balgevoel opbouwen. Vraag naar de actuele startdatum.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className={styles.trial} aria-labelledby="proef-kop">
          <div className={styles.trialInner}>
            <Reveal className={styles.trialText}>
              <p className={styles["caption-3"]}>Nieuw hier?</p>
              <h2 id="proef-kop" className={styles["heading-1"]}>
                Eerst proberen,
                <br />
                dan kiezen.
              </h2>
              <ul className={styles.trialList}>
                <li>Je maakt kennis met je trainer en het veld</li>
                <li>We plannen samen een moment dat past</li>
                <li>Je ervaart de aanpak voordat je een pakket kiest</li>
                <li>Geen blok of jaarpakket nodig om te beginnen</li>
              </ul>
              <a href="#aanmelden" className={styles.btnCream}>
                Proefles aanvragen
                <Arrow className={styles.btnIcon} />
              </a>
            </Reveal>
            <div className={styles.trialVisual}>
              <div className={styles.trialCircle} />
              <Image
                src={CUTOUTS.c3593.src}
                alt={CUTOUTS.c3593.alt}
                width={CUTOUTS.c3593.width}
                height={CUTOUTS.c3593.height}
                sizes="(max-width: 768px) 55vw, 340px"
                className={styles.trialKid}
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section className={styles.section} id="zo-werkt-het" aria-labelledby="stappen-kop">
          <Reveal>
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
                <h3 className={styles["heading-5"]}>{s.title}</h3>
                <p className={styles["body-3"]}>{s.text}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className={styles.session}>
            <h3 className={styles["heading-4"]}>Wat doen we in zestig minuten?</h3>
            <ol className={styles.sessionList}>
              {SESSION_STEPS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </Reveal>
        </section>

        <section className={styles.section} id="trainers" aria-labelledby="trainers-kop">
          <Reveal className={styles.split}>
            <h2 id="trainers-kop" className={styles["heading-1"]}>
              Dit zijn je
              <br />
              trainers.
            </h2>
            <p className={`${styles["body-2"]} ${styles.lead}`}>
              Jelte, Rik en Wout trainen mee. Jelte begon de school na jaren jeugdtraining bij IVO Velden en
              werkt daarnaast als hoofdtrainer van FCV JO15 1 en assistent bij de jeugd van VVV Venlo.
            </p>
          </Reveal>
          <ul className={styles.team}>
            {TEAM.map((p, i) => (
              <Reveal as="li" key={p.src} delay={i * 70} className={styles.member}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  sizes="(max-width: 768px) 46vw, 260px"
                  style={{ objectPosition: "50% 22%" }}
                />
                <p className={styles["title-3"]}>Trainer</p>
              </Reveal>
            ))}
          </ul>
        </section>

        <section className={styles.when} id="tijden" aria-labelledby="tijden-kop">
          <div className={styles.whenInner}>
            <Reveal>
              <h2 id="tijden-kop" className={styles["heading-1"]}>
                Wanneer en waar?
              </h2>
              <p className={`${styles["body-2"]} ${styles.lead}`}>
                Op werkdagen, in drie groepen. Op welke dagen er precies getraind wordt, hoor je bij je
                proefles.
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
                <p className={styles["title-2"]}>{SITE.venue}</p>
                <p className={styles["body-3"]}>
                  {SITE.street}, {SITE.postalCode} {SITE.city}
                  <br />
                  Kunstgras, bereikbaar vanuit Venlo, Blerick en Tegelen.
                </p>
                <a href={SITE.mapsUrl} className={styles.textLink} target="_blank" rel="noopener noreferrer">
                  Open de route in Google Maps
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className={styles.section} id="pakketten" aria-labelledby="pakketten-kop">
          <Reveal>
            <h2 id="pakketten-kop" className={styles["heading-1"]}>
              Kies je tempo.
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

        <section className={styles.section} id="vragen" aria-labelledby="vragen-kop">
          <Reveal>
            <h2 id="vragen-kop" className={styles["heading-1"]}>
              Nog even twijfelen?
            </h2>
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
        </section>

        <section className={styles.final} id="aanmelden" aria-labelledby="aanmelden-kop">
          <div className={styles.finalInner}>
            <Reveal className={styles.finalText}>
              <h2 id="aanmelden-kop" className={styles["heading-1"]}>
                Tijd voor je
                <br />
                eerste bal.
              </h2>
              <p className={`${styles["body-2"]} ${styles.lead}`}>
                Laat je gegevens achter en we plannen samen een proefles. Liever bellen of mailen? Dat kan
                ook.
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
        <p className={styles.megaWord} aria-hidden="true">
          Janssen
        </p>
        <p className={`${styles["caption-4"]} ${styles.legal}`}>
          © {new Date().getFullYear()} Janssen Voetbalschool. KvK {SITE.kvk}.
        </p>
      </footer>
    </>
  );
}
