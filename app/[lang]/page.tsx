import StudioArrow from "./studio-arrow";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { preload } from "react-dom";
import Link from "next/link";
import { copy, work } from "@/lib/story-flow";
import StoryFooter from "./story-footer";
import StoryHeader from "./story-header";
import styles from "./story-home.module.css";

const printThread = {
  d: "M75 686 C230 531 357 659 498 601 C642 542 679 362 831 359 C972 355 1015 449 1111 418 C1187 394 1146 319 1094 360 C1047 397 1077 461 1163 438 C1316 397 1413 217 1623 91",
  pathLength: 1,
  vectorEffect: "non-scaling-stroke",
  strokeLinecap: "round",
} as const;

const breezePaths = {
  opening: [
    "M18 685 C226 546 400 680 563 552 C731 418 791 386 947 409 C1125 437 1282 463 1450 259 C1512 185 1571 159 1635 152",
    "M197 712 C378 682 499 705 660 568 C820 425 895 463 1054 469 C1210 478 1382 444 1507 313 C1565 251 1618 222 1651 220",
    "M646 553 C798 386 910 375 1040 402 C1210 432 1288 401 1408 288 C1495 207 1568 120 1617 122",
  ],
  tide: ["M92 456 C260 447 356 385 465 299 C591 199 699 162 884 82", "M247 506 C405 465 513 398 629 316 C749 229 849 186 1002 126"],
  middle: ["M20 474 C201 448 318 348 476 265 C642 177 810 178 1010 43", "M55 516 C286 481 361 397 515 313 C670 230 816 211 951 137"],
  return: ["M206 502 C411 480 525 404 600 326 C745 177 810 158 1012 85", "M285 542 C445 496 560 430 656 345 C768 246 863 220 1009 179"],
} as const;

function WaveSparks({ paths, count = 5 }: { paths: readonly string[]; count?: number }) {
  return (
    <g className={styles.waveSparks} data-wave-sparks aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const duration = `${6.1 + (i % 3) * .63}s`;
        const phase = `-${.38 + i * 1.29}s`;
        return (
          <g key={i} opacity="0" data-wave-particle>
            <animateMotion path={paths[i % paths.length]} rotate="auto" dur={duration} begin={phase} repeatCount="indefinite" />
            <animate attributeName="opacity" values={i % 3 === 0 ? "0;.78;.52;0" : "0;.51;.35;0"} keyTimes="0;.19;.72;1" dur={duration} begin={phase} repeatCount="indefinite" />
            <path d="M-12 0H-3" stroke="#bce792" strokeWidth="1.25" strokeLinecap="round" opacity=".55" />
            <circle r={i % 3 === 0 ? 2.45 : 1.65} fill={i % 2 === 0 ? "#eff9bd" : "#b5f098"} />
          </g>
        );
      })}
    </g>
  );
}

function FoldBreeze({ paths }: { paths: readonly string[] }) {
  return (
    <svg className={styles.foldBreeze} viewBox="0 0 1000 550" preserveAspectRatio="none" focusable="false" aria-hidden="true">
      <WaveSparks paths={paths} count={5} />
    </svg>
  );
}

const introduction = {
  ro: {
    description: "FlowCraft Studio este un studio independent de design și dezvoltare web. Descoperă cum am lucrat cu Arta în Dar, Zephira Events și AHA Craft Beer.",
    lead: "Suntem FlowCraft Studio. Facem design și dezvoltare web pentru afaceri și organizații care vor ca site-ul lor să spună ceva despre cine sunt.",
    discover: "Descoperă studioul",
    studio: "Studioul",
    studioTitle: "Design și dezvoltare, în același studio.",
    studioText: "Construim site-uri de prezentare și magazine online. Ne ocupăm de cum arată, cum se folosesc și ce poți administra singur după lansare.",
    projects: "Proiectele",
    projectsTitle: "Trei proiecte. Trei puncte de plecare.",
    cases: [
      "Pentru o asociație culturală, am pus în față atelierele, oamenii care le fac posibile și felurile în care te poți implica.",
      "Pentru o sală de evenimente, am adus fotografiile, meniurile și cererea de disponibilitate în același loc. Îți poți imagina seara înainte să întrebi de o dată.",
      "Pentru o berărie artizanală, am construit o lume în jurul berilor, cu pădure și lupi, și un magazin cu stoc și comenzi. Cele două fac parte din aceeași experiență.",
    ],
    details: "Despre proiect",
    purpose: "Scopul nostru",
    purposeTitle: "Povestea există deja.",
    purposeText: "E în munca pe care o faci zi de zi și în lucrurile pe care le faci altfel. Noi vrem ca oamenii să le poată vedea și online, chiar dacă nu te-au întâlnit încă.",
    process: "Cum lucrăm",
    contact: "Scrie-ne",
  },
  en: {
    description: "FlowCraft Studio is an independent web design and development studio. Explore our work with Arta în Dar, Zephira Events and AHA Craft Beer.",
    lead: "We’re FlowCraft Studio. We design and build websites for businesses and organisations that want their site to feel like them.",
    discover: "Get to know the studio",
    studio: "The studio",
    studioTitle: "Design and development in one studio.",
    studioText: "We build websites and online shops. We take care of how they look, how they work and what you can manage yourself after launch.",
    projects: "The projects",
    projectsTitle: "Three projects. Three starting points.",
    cases: [
      "For a cultural nonprofit, we put the workshops, the people who make them possible and the ways to get involved up front.",
      "For an event venue, we brought photos, menus and availability enquiries together. You can picture the evening before you ask about a date.",
      "For a craft brewery, we built a world of woodland and wolves around the beers, alongside a shop that manages stock and orders. Both belong to the same experience.",
    ],
    details: "About the project",
    purpose: "Our purpose",
    purposeTitle: "The story is already there.",
    purposeText: "It’s in the work you do every day and in the things you do differently. We want people to see those things online, even if they haven’t met you yet.",
    process: "How we work",
    contact: "Write to us",
  },
} as const;

const studioNotes = {
  ro: {
    principles: [
      ["Claritate", "Oferta și informațiile importante se găsesc ușor, inclusiv pe telefon."],
      ["Atmosferă", "Imaginile, ritmul și interacțiunile transmit ceva ce vizitatorul poate ține minte."],
      ["Direcție", "De la prima impresie până la contact, rezervare sau cerere, următorul pas e ușor de găsit."],
    ],
    services: "Vezi serviciile",
    method: "Cum lucrăm",
    methodTitle: "Întâi structura. Apoi atmosfera.",
    methodText: "Începem cu ce faci, cu oamenii cărora te adresezi și cu ce vrei să afle sau să poată face pe site.",
    steps: [
      ["Descoperire", "Înțelegem afacerea, publicul și scopul site-ului."],
      ["Structură", "Punem în ordine informațiile și traseul prin pagini."],
      ["Direcție vizuală", "Alegem imaginile, ritmul și stilul potrivit poveștii."],
      ["Dezvoltare", "Construim site-ul și interacțiunile pe care le-am stabilit."],
      ["Finisare și lansare", "Verificăm site-ul pe telefon și desktop, apoi îl lansăm."],
    ],
    methodLink: "Vezi procesul complet",
    labTitle: "Două concepte pe care le poți explora.",
    labIntro: "În Studio Lab încercăm idei pe site-uri demonstrative, nu doar pe machete.",
    demos: [
      ["Morrow Café", "Cafenea", "Un concept editorial care pornește de la atmosfera locului și ajunge firesc la meniu și rezervare."],
      ["Restaurant Concept", "Restaurant", "O prezentare cu ritm cinematografic, în care experiența unui restaurant duce firesc spre rezervare."],
    ],
    openDemo: "Deschide demoul",
  },
  en: {
    principles: [
      ["Clarity", "The offer and key information are easy to find, including on mobile."],
      ["Atmosphere", "Images, rhythm and interactions give visitors something to remember."],
      ["Direction", "From first impression to contact, a booking or an enquiry, the next step is easy to find."],
    ],
    services: "See our services",
    method: "How we work",
    methodTitle: "First the structure. Then the atmosphere.",
    methodText: "We begin with what you do, who you’re speaking to and what you want people to learn or do on your site.",
    steps: [
      ["Discovery", "We get to know the business, its audience and what the site needs to do."],
      ["Structure", "We organise the information and plan the journey through the pages."],
      ["Visual direction", "We choose the imagery, rhythm and style that suit the story."],
      ["Development", "We build the site and the interactions we’ve planned."],
      ["Polish and launch", "We check the site on mobile and desktop, then launch it."],
    ],
    methodLink: "See the full process",
    labTitle: "Two concepts you can explore.",
    labIntro: "Studio Lab is where we try out ideas in working demos, not just mockups.",
    demos: [
      ["Morrow Café", "Café", "An editorial concept that starts with the feel of the café and leads naturally to its menu and bookings."],
      ["Restaurant Concept", "Restaurant", "A cinematic presentation that leads naturally from the dining experience to a reservation."],
    ],
    openDemo: "Open the demo",
  },
} as const;

const demoRoutes = ["/projects/morrow-cafe", "/demo/restaurant"] as const;

type Props = { params: Promise<{lang:string}> };

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {lang} = await params;
  if (lang !== "ro" && lang !== "en") notFound();
  return { title: copy[lang].title, description: introduction[lang].description, alternates:{canonical:`/${lang}`, languages:{ro:"/ro",en:"/en"}} };
}

export default async function StoryHome({params}: Props) {
  const {lang} = await params;
  if (lang !== "ro" && lang !== "en") notFound();
  preload("/story-first/matrita-mobil.webp", { as: "image", fetchPriority: "high", media: "(max-width: 720px)" });
  preload("/story-first/matrita.webp", { as: "image", fetchPriority: "high", media: "(width > 720px)" });
  const t = copy[lang];
  const home = introduction[lang];
  const notes = studioNotes[lang];
  return (
    <div className={styles.page} data-story-home data-story-view="home" data-lang={lang} id="top">
      <a className={styles.skip} href="#content">{t.skip}</a>
      <StoryHeader lang={lang} />
      <main id="content" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="headline">
          <div className={styles.printStage} data-print-stage aria-hidden="true">
            <svg className={styles.printThread} viewBox="0 0 1600 800" preserveAspectRatio="xMidYMid slice" focusable="false" fill="none">
              <path {...printThread} className={styles.printThreadBase} stroke="currentColor" strokeWidth="2.6" />
              <path {...printThread} className={styles.printThreadGlow} stroke="#b6ef86" strokeWidth="11" />
              <WaveSparks paths={breezePaths.opening} count={8} />
            </svg>
          </div>
          <div className={styles.heroCopy} data-home-opening-copy>
            <p className={styles.printKicker}>Find your flow</p>
            <h1 id="headline">{t.first}<br/><em>{t.last}</em></h1>
            <p className={styles.intro}>{home.lead}</p>
            <div className={styles.heroActions}>
              <a className={styles.homeLink} href="#studio">{home.discover} <StudioArrow direction="down" /></a>
            </div>
          </div>
          <div className={`${styles.flow} ${styles.openingGallery}`} data-opening-gallery>
            <ol className={`${styles.film} ${styles.steppedProjects}`} aria-label={t.chapterLabel}>
              {work.map((entry, i) => <li key={entry.id} data-home-opening-tile>
                <Link
                  className={styles.frame}
                  data-print-photo={entry.id}
                  href={`/${lang}/projects#story-${entry.id}`}
                  aria-label={`${home.details}: ${entry.name}`}
                >
                  <Image src={`/story-first/${entry.id}.webp`} alt="" fill style={{objectPosition:"var(--art-focus, 50% 49%)"}} sizes="(max-width: 720px) 32vw, (max-width: 1600px) 33vw, 525px" />
                  <span className={styles.frameIndex} aria-hidden="true">0{i+1}</span>
                  <span className={styles.frameName}>{entry.name}</span>
                  <span className={styles.frameDirection} aria-hidden="true"><StudioArrow /></span>
                </Link>
              </li>)}
            </ol>
            <p className={styles.flowFoot}><span>{t.thread}</span><span>{t.independent}</span></p>
          </div>
        </section>

        <div className={`${styles.printAfter} ${styles.flowEdition}`} data-print-after>
          <div className={styles.flowBackdrop} aria-hidden="true">
            <i className={styles.waveTide}><FoldBreeze paths={breezePaths.tide} /></i>
            <i className={styles.waveMiddle}><FoldBreeze paths={breezePaths.middle} /></i>
            <i className={styles.waveReturn}><FoldBreeze paths={breezePaths.return} /></i>
          </div>
          <section className={`${styles.homeChapter} ${styles.studioOpening}`} id="studio" aria-labelledby="studio-title">
            <div className={styles.printFolio}><p className={styles.eyebrow}><span />{home.studio}</p><span aria-hidden="true">01 / 05</span></div>
            <div className={styles.studioIntro} data-home-reveal>
              <h2 id="studio-title">{home.studioTitle}</h2>
              <div>
                <p>{home.studioText}</p>
                <Link className={styles.homeLink} href={`/${lang}/services`}>{notes.services} <StudioArrow /></Link>
              </div>
            </div>
            <dl className={styles.studioPrinciples} data-home-reveal>
              {notes.principles.map(([title, detail], i) => <div key={title}>
                <span aria-hidden="true">0{i+1}</span><dt>{title}</dt><dd>{detail}</dd>
              </div>)}
            </dl>
          </section>

          <section className={styles.homeChapter} aria-labelledby="projects-title">
            <div className={styles.printFolio}><p className={styles.eyebrow}><span />{home.projects}</p><span aria-hidden="true">02 / 05</span></div>
            <h2 className={styles.chapterHeading} id="projects-title" data-home-reveal>{home.projectsTitle}</h2>
            <ol className={styles.projectStories}>
              {work.map((entry, i) => <li key={entry.id} className={styles.projectStory}>
                <figure className={styles.projectPrint} data-project-print={entry.id} data-home-reveal>
                  <div className={styles.projectImage}><Image src={`/story-first/${entry.id}.webp`} alt={entry[lang].alt} fill sizes="(max-width: 720px) calc(100vw - 40px), (max-width: 1600px) 50vw, 750px" /></div>
                </figure>
                <div className={styles.projectNotes} data-home-reveal="copy">
                  <p className={styles.projectLabel}><span aria-hidden="true">0{i+1} / </span>{entry[lang].type}</p>
                  <h3>{entry.name}</h3>
                  <p>{home.cases[i]}</p>
                  <Link className={styles.homeLink} href={`/${lang}/projects#story-${entry.id}`} aria-label={`${home.details}: ${entry.name}`}>{home.details} <StudioArrow /></Link>
                </div>
              </li>)}
            </ol>
          </section>

          <section className={styles.homeChapter} aria-labelledby="home-method-title">
            <div className={styles.printFolio}><p className={styles.eyebrow}><span />{notes.method}</p><span aria-hidden="true">03 / 05</span></div>
            <div className={styles.methodSpread}>
              <div data-home-reveal>
                <h2 id="home-method-title">{notes.methodTitle}</h2>
                <p>{notes.methodText}</p>
                <Link className={styles.homeLink} href={`/${lang}/process`}>{notes.methodLink} <StudioArrow /></Link>
              </div>
              <ol className={styles.methodSequence} data-home-reveal="copy">
                {notes.steps.map(([title, detail], i) => <li key={title}>
                  <span aria-hidden="true">0{i+1}</span><div><h3>{title}</h3><p>{detail}</p></div>
                </li>)}
              </ol>
            </div>
          </section>

          <section className={styles.homeChapter} aria-labelledby="home-lab-title">
            <div className={styles.printFolio}><p className={styles.eyebrow}><span />Studio Lab</p><span aria-hidden="true">04 / 05</span></div>
            <div className={styles.studioIntro} data-home-reveal>
              <h2 id="home-lab-title">{notes.labTitle}</h2><p>{notes.labIntro}</p>
            </div>
            <div className={styles.labProofs} data-home-reveal="copy">
              {notes.demos.map(([title, type, detail], i) => <article key={title}>
                <p className={styles.projectLabel}>{type}</p>
                <h3>{title}</h3><p>{detail}</p>
                <Link className={styles.homeLink} href={`/${lang}${demoRoutes[i]}`} aria-label={`${notes.openDemo}: ${title}`}>{notes.openDemo} <StudioArrow /></Link>
              </article>)}
            </div>
          </section>

          <section className={`${styles.homeChapter} ${styles.studioPurpose}`} aria-labelledby="purpose-title">
            <div className={styles.printFolio}><p className={styles.eyebrow}><span />{home.purpose}</p><span aria-hidden="true">05 / 05</span></div>
            <h2 id="purpose-title" data-home-reveal>{home.purposeTitle}</h2>
            <p data-home-reveal="copy">{home.purposeText}</p>
            <div className={styles.purposeLinks} data-home-reveal="copy">
              <Link className={styles.homeLink} href={`/${lang}/process`}>{home.process} <StudioArrow /></Link>
              <Link className={styles.homeLink} href={`/${lang}/contact`}>{home.contact} <StudioArrow /></Link>
            </div>
          </section>
        </div>
      </main>
      <StoryFooter lang={lang} showInvitation={false} strapline={lang === "ro" ? "Studio independent de design și dezvoltare web." : "Independent web design and development studio."} />
    </div>
  );
}
