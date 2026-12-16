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

type Props = { params: Promise<{lang:string}> };

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {lang} = await params;
  if (lang !== "ro" && lang !== "en") notFound();
  return { title: copy[lang].title, description: introduction[lang].description, alternates:{canonical:`/${lang}`, languages:{ro:"/ro",en:"/en"}} };
}

export default async function StoryHome({params}: Props) {
  const {lang} = await params;
  if (lang !== "ro" && lang !== "en") notFound();
  preload("/story-first/matrita.webp", { as: "image", fetchPriority: "high" });
  const t = copy[lang];
  const home = introduction[lang];
  return (
    <div className={styles.page} data-story-home data-story-view="home" data-lang={lang} id="top">
      <a className={styles.skip} href="#content">{t.skip}</a>
      <StoryHeader lang={lang} />
      <main id="content" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="headline">
          <div className={styles.printStage} data-print-stage aria-hidden="true">
            <svg className={styles.printThread} viewBox="0 0 1600 800" preserveAspectRatio="xMidYMid slice" focusable="false" fill="none">
              <path {...printThread} className={styles.printThreadBase} stroke="currentColor" strokeWidth="2.6" />
              <path {...printThread} className={styles.printThreadSweep} stroke="#ddf3bc" strokeWidth="4" data-print-thread-sweep />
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
            <i className={styles.waveTide} data-motion-trace />
            <i className={styles.waveMiddle} data-motion-trace />
            <i className={styles.waveReturn} data-motion-trace />
          </div>
          <section className={`${styles.homeChapter} ${styles.studioOpening}`} id="studio" aria-labelledby="studio-title">
            <div className={styles.printFolio}><p className={styles.eyebrow}><span />{home.studio}</p><span aria-hidden="true">01 / 03</span></div>
            <div className={styles.studioIntro} data-home-reveal>
              <h2 id="studio-title">{home.studioTitle}</h2>
              <p>{home.studioText}</p>
            </div>
          </section>

          <section className={styles.homeChapter} aria-labelledby="projects-title">
            <div className={styles.printFolio}><p className={styles.eyebrow}><span />{home.projects}</p><span aria-hidden="true">02 / 03</span></div>
            <h2 className={styles.chapterHeading} id="projects-title" data-home-reveal>{home.projectsTitle}</h2>
            <ol className={styles.projectStories}>
              {work.map((entry, i) => <li key={entry.id} className={styles.projectStory}>
                <figure className={styles.projectPrint} data-project-print={entry.id} data-home-reveal>
                  <div className={styles.projectImage}><Image src={`/story-first/${entry.id}.webp`} alt={entry[lang].alt} fill sizes="(max-width: 720px) 94vw, (max-width: 1600px) 50vw, 750px" /></div>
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

          <section className={`${styles.homeChapter} ${styles.studioPurpose}`} aria-labelledby="purpose-title">
            <div className={styles.printFolio}><p className={styles.eyebrow}><span />{home.purpose}</p><span aria-hidden="true">03 / 03</span></div>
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
