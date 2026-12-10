import Image from "next/image";
import styles from "@/concepts/c3/c3.module.css";
import { Nav } from "@/concepts/c3/Nav";
import { Reveal } from "@/concepts/c3/Reveal";
import { SignupFlow } from "@/concepts/c3/SignupFlow";
import {
  Arrow,
  Ball,
  Boot,
  Cone,
  Eye,
  Mail,
  Phone,
  Pin,
  Pitch,
  Stopwatch,
  Whistle,
} from "@/concepts/c3/Art";
import { PHOTOS } from "@/data/photos";
import { FAQ, GROUPS, PACKAGES, SESSION_STEPS, SITE } from "@/data/site";

const FACTS = [
  { n: "60", label: "minuten per training" },
  { n: "10", label: "lessen in een blok" },
  { n: "3", label: "groepen per werkdag" },
];

const TICKER = ["Techniek", "Tempo", "Zelfvertrouwen", "Balcontact", "Plezier"];

const STEPS = [
  {
    icon: Whistle,
    title: "Aanmelden",
    text: "Vul in vier korte stappen je gegevens in. Geen account, geen gedoe.",
  },
  {
    icon: Pitch,
    title: "Proefles",
    text: "We plannen samen een moment op Sportpark Theo Lommen. Je ervaart de aanpak voordat je iets kiest.",
  },
  {
    icon: Stopwatch,
    title: "Kiezen",
    text: "Bevalt het? Dan kies je een blok van 10 lessen, het jaarpakket van 40 lessen of een les 2 op 1.",
  },
];

const SESSION_ICONS = [Boot, Ball, Cone, Eye];

const MOSAIC = [
  { p: PHOTOS.p3687, pos: "50% 40%", cls: "mBig" },
  { p: PHOTOS.p3631, pos: "50% 45%", cls: "" },
  { p: PHOTOS.p3696, pos: "50% 55%", cls: "" },
  { p: PHOTOS.p3942, pos: "50% 50%", cls: "" },
  { p: PHOTOS.p3894, pos: "50% 60%", cls: "" },
];

const TEAM = [PHOTOS.p4009, PHOTOS.p4024, PHOTOS.p4038, PHOTOS.p4046];

export default function Concept3Page() {
  return (
    <>
      <a href="#inhoud" className={styles.skip}>
        Ga naar de inhoud
      </a>
      <Nav />

      <main id="inhoud">
        <section id="top" className={styles.hero}>
          <div className={styles.heroPhoto}>
            <Image
              src={PHOTOS.p3687.src}
              alt={PHOTOS.p3687.alt}
              width={PHOTOS.p3687.width}
              height={PHOTOS.p3687.height}
              sizes="(max-width: 1024px) 100vw, 50vw"
              style={{ objectPosition: "50% 30%" }}
              fetchPriority="high"
              loading="eager"
            />
          </div>
          <div className={styles.heroText}>
            <p className={styles["caption-3"]}>Voetbaltraining in Velden</p>
            <h1 className={styles.display}>
              Meer bal.
              <br />
              <span className={styles.accent}>Minder wachten.</span>
            </h1>
            <p className={`${styles["body-2"]} ${styles.heroLead}`}>
              Extra training naast de club, in kleine groepjes. Strakke opbouw, veel herhaling en elke
              training een stap vooruit.
            </p>
            <div className={styles.heroActions}>
              <a href="#aanmelden" className={styles.btnLarge}>
                Start je proefles
                <Arrow className={styles.btnIcon} />
              </a>
              <a href={SITE.press.url} className={styles.proof} target="_blank" rel="noopener noreferrer">
                Gezien bij {SITE.press.outlet}
              </a>
            </div>
            <ul className={styles.facts}>
              {FACTS.map((f) => (
                <li key={f.label}>
                  <span className={styles.factNum}>{f.n}</span>
                  <span className={styles["body-5"]}>{f.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className={styles.ticker} aria-hidden="true">
          <div className={styles.tickerTrack}>
            {[0, 1].map((k) => (
              <ul key={k} className={styles.tickerList}>
                {TICKER.concat(TICKER).map((t, i) => (
                  <li key={`${t}-${i}`}>
                    {t}
                    <Ball className={styles.tickerIcon} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <section className={styles.sectionLight} id="zo-werkt-het" aria-labelledby="stappen-kop">
          <div className={styles.inner}>
            <Reveal className={styles.sectionHead}>
              <p className={styles["caption-3"]}>Zo werkt het</p>
              <h2 id="stappen-kop" className={styles["heading-1"]}>
                Drie stappen naar je eerste training.
              </h2>
            </Reveal>
            <ol className={styles.steps}>
              {STEPS.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 90} className={styles.step}>
                  <span className={styles.bigNum} aria-hidden="true">
                    0{i + 1}
                  </span>
                  <s.icon className={styles.stepIcon} />
                  <div>
                    <h3 className={styles["heading-4"]}>{s.title}</h3>
                    <p className={styles["body-3"]}>{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
            <a href="#aanmelden" className={styles.btnLarge}>
              Start je proefles
              <Arrow className={styles.btnIcon} />
            </a>
          </div>
        </section>

        <section className={styles.sectionDark} id="training" aria-labelledby="training-kop">
          <div className={styles.inner}>
            <Reveal className={styles.sectionHead}>
              <p className={styles["caption-3"]}>De training</p>
              <h2 id="training-kop" className={styles["heading-1"]}>
                Zestig minuten. Vier blokken.
              </h2>
            </Reveal>
            <ol className={styles.blocks}>
              {SESSION_STEPS.map((s, i) => {
                const Icon = SESSION_ICONS[i];
                return (
                  <Reveal as="li" key={s} delay={i * 80} className={styles.block}>
                    <span className={styles.blockNum} aria-hidden="true">
                      {i + 1}
                    </span>
                    <Icon className={styles.blockIcon} />
                    <p className={styles["title-2"]}>{s}</p>
                  </Reveal>
                );
              })}
            </ol>
            <ul className={styles.mosaic} aria-label="Foto’s van de trainingen">
              {MOSAIC.map(({ p, pos, cls }) => (
                <li key={p.src} className={`${styles.tile} ${cls ? styles[cls] : ""}`}>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    sizes="(max-width: 768px) 50vw, 25vw"
                    style={{ objectPosition: pos }}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.sectionLight} id="aanbod" aria-labelledby="aanbod-kop">
          <div className={styles.inner}>
            <Reveal className={styles.sectionHead}>
              <p className={styles["caption-3"]}>Voor wie</p>
              <h2 id="aanbod-kop" className={styles["heading-1"]}>
                Kies je speelveld.
              </h2>
            </Reveal>
            <div className={styles.offers}>
              <Reveal as="article" className={styles.offer}>
                <Image
                  src={PHOTOS.p3591.src}
                  alt={PHOTOS.p3591.alt}
                  width={PHOTOS.p3591.width}
                  height={PHOTOS.p3591.height}
                  sizes="(max-width: 768px) 100vw, 560px"
                  style={{ objectPosition: "50% 55%" }}
                />
                <div className={styles.offerBody}>
                  <h3 className={styles["heading-3"]}>Jeugd naast de club</h3>
                  <p className={styles["body-3"]}>
                    Je speelt al bij een club en wilt extra werken aan sneller handelen, sterker zijn in 1
                    tegen 1 en meer zelfvertrouwen in de wedstrijd. Jeugdspelers komen uit heel Limburg.
                  </p>
                </div>
              </Reveal>
              <Reveal as="article" delay={100} className={styles.offer}>
                <Image
                  src={PHOTOS.p3566.src}
                  alt={PHOTOS.p3566.alt}
                  width={PHOTOS.p3566.width}
                  height={PHOTOS.p3566.height}
                  sizes="(max-width: 768px) 100vw, 560px"
                  style={{ objectPosition: "50% 70%" }}
                />
                <div className={styles.offerBody}>
                  <h3 className={styles["heading-3"]}>Mini Voetbalschool</h3>
                  <p className={styles["body-3"]}>
                    Voor kinderen van 3 t/m 5 jaar, samen met een ouder. Plezier eerst: spelen, bewegen en
                    balgevoel opbouwen. Vraag naar de actuele startdatum.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className={styles.sectionDark} id="trainers" aria-labelledby="trainers-kop">
          <div className={styles.inner}>
            <Reveal className={styles.sectionHead}>
              <p className={styles["caption-3"]}>De trainers</p>
              <h2 id="trainers-kop" className={styles["heading-1"]}>
                Jelte, Rik en Wout staan klaar.
              </h2>
              <p className={`${styles["body-2"]} ${styles.lead}`}>
                Jelte Janssen begon de school na jaren jeugdtraining bij IVO Velden. Hij is hoofdtrainer van FCV
                JO15-1 en assistent bij de jeugd van VVV-Venlo. Die ervaring neemt hij mee naar elke training.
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
                    sizes="(max-width: 768px) 46vw, 280px"
                    style={{ objectPosition: "50% 22%" }}
                  />
                  <p className={styles["title-3"]}>Trainer</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.sectionLight} id="pakketten" aria-labelledby="pakketten-kop">
          <div className={styles.inner}>
            <Reveal className={styles.sectionHead}>
              <p className={styles["caption-3"]}>Pakketten</p>
              <h2 id="pakketten-kop" className={styles["heading-1"]}>
                Eerst proefles. Dan pas kiezen.
              </h2>
            </Reveal>
            <ul className={styles.packages}>
              {PACKAGES.map((p, i) => (
                <Reveal as="li" key={p.id} delay={i * 90} className={`${styles.package} ${p.popular ? styles.packagePop : ""}`}>
                  {p.popular && <span className={styles.tag}>Meest gekozen</span>}
                  <h3 className={styles["title-1"]}>{p.name}</h3>
                  <p className={styles.price}>
                    <span>€{p.price}</span>
                    <span className={styles["body-5"]}>{p.unit}</span>
                  </p>
                  <p className={styles["body-3"]}>{p.note}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.sectionDark} id="tijden" aria-labelledby="tijden-kop">
          <div className={styles.inner}>
            <Reveal className={styles.sectionHead}>
              <p className={styles["caption-3"]}>Wanneer en waar</p>
              <h2 id="tijden-kop" className={styles["heading-1"]}>
                Werkdagen. Drie aftrappen.
              </h2>
              <p className={`${styles["body-2"]} ${styles.lead}`}>
                Op welke dag je kind precies traint, bespreken we bij de proefles.
              </p>
            </Reveal>
            <ul className={styles.groups}>
              {GROUPS.map((g, i) => (
                <Reveal as="li" key={g.name} delay={i * 80} className={styles.group}>
                  <span className={styles["caption-3"]}>{g.name}</span>
                  <span className={styles.groupTime}>{g.time}</span>
                </Reveal>
              ))}
            </ul>
            <Reveal className={styles.place}>
              <Pin className={styles.placeIcon} />
              <div>
                <p className={styles["title-1"]}>{SITE.venue}</p>
                <p className={styles["body-3"]}>
                  {SITE.street}, {SITE.postalCode} {SITE.city}. Kunstgras, bereikbaar vanuit Venlo, Blerick,
                  Tegelen en Velden.
                </p>
                <a href={SITE.mapsUrl} className={styles.textLink} target="_blank" rel="noopener noreferrer">
                  Open de route in Google Maps
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className={styles.sectionLight} id="vragen" aria-labelledby="vragen-kop">
          <div className={`${styles.inner} ${styles.faqWrap}`}>
            <Reveal className={styles.sectionHead}>
              <p className={styles["caption-3"]}>Vragen</p>
              <h2 id="vragen-kop" className={styles["heading-1"]}>
                Eerst even checken?
              </h2>
              <p className={`${styles["body-2"]} ${styles.lead}`}>
                Staat je vraag er niet bij? Bel of mail gerust.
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
          <div className={`${styles.inner} ${styles.finalInner}`}>
            <Reveal className={styles.finalText}>
              <h2 id="aanmelden-kop" className={styles["heading-1"]}>
                Aftrap in vier stappen.
              </h2>
              <p className={`${styles["body-2"]} ${styles.lead}`}>
                Vraag je proefles aan. Je zit nergens aan vast, een pakket kies je pas daarna.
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
            <Reveal delay={80}>
              <SignupFlow />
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
