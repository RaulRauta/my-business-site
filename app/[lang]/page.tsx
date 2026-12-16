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

type Props = { params: Promise<{lang:string}> };

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {lang} = await params;
  if (lang !== "ro" && lang !== "en") notFound();
  return { title: copy[lang].title, description: copy[lang].description, alternates:{canonical:`/${lang}`, languages:{ro:"/ro",en:"/en"}} };
}

export default async function StoryHome({params}: Props) {
  const {lang} = await params;
  if (lang !== "ro" && lang !== "en") notFound();
  preload("/story-first/matrita.webp", { as: "image", fetchPriority: "high" });
  const t = copy[lang];
  const moments = [t.people, t.path, t.world];
  const contact = `/${lang}/contact`;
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
          <div className={styles.heroCopy}>
            <p className={styles.printKicker}>Find your flow</p>
            <h1 id="headline">{t.first}<br/><em>{t.last}</em></h1>
            <p className={styles.intro}>{t.intro}</p>
            <div className={styles.heroActions}>
              <Link className={styles.printAction} href={`/${lang}/projects`}>{lang === "ro" ? "Vezi proiectele" : "See our work"} <StudioArrow /></Link>
              <Link className={styles.softButton} href={contact}>{t.contact} <StudioArrow /></Link>
            </div>
          </div>
          <div className={styles.flow}>
            <ol className={styles.film} aria-label={t.chapterLabel}>
              {work.map((entry,i) => <li key={entry.id}>
                <Link className={styles.frame} data-print-project={i} data-print-photo={entry.id} href={`/${lang}/projects#story-${entry.id}`} aria-label={`0${i+1} · ${entry.name} · ${moments[i]}`}>
                  <Image src={`/story-first/${entry.id}.webp`} alt="" fill style={{objectPosition: "var(--art-focus, 50% 49%)"}} sizes="(max-width: 720px) 32vw, (max-width: 1600px) 33vw, 525px"/>
                  <span className={styles.frameIndex}>0{i+1}</span>
                  <span className={styles.frameName}>{entry.name}</span>
                </Link>
              </li>)}
            </ol>
            <p className={styles.flowFoot}><span>{t.thread}</span><span>{t.independent}</span></p>
          </div>
        </section>

        <div className={styles.printAfter} data-print-after>
          <section className={styles.homePrinciples} aria-labelledby="principles-title">
            <div className={styles.printFolio}>
              <p className={styles.eyebrow}><span />{lang === "ro" ? "Ce construim" : "What we build"}</p>
              <span aria-hidden="true">01 / 03</span>
            </div>
            <h2 id="principles-title">{lang === "ro" ? "Un site care te ghidează." : "A site that guides you."}</h2>
            <ol>
              {(lang === "ro" ? [
                ["Claritate","Oferta și acțiunile importante se înțeleg din prima, inclusiv pe telefon."],
                ["Atmosferă","Ritmul, contrastul și interacțiunile au rolul de a face locul sau marca memorabilă."],
                ["Direcție","Designul duce firesc spre contact, rezervare sau cerere, fără să forțeze pasul."],
              ] : [
                ["Clarity","The offer and key actions are clear at a glance, including on mobile."],
                ["Atmosphere","Rhythm, contrast and interactions help people remember the place or brand."],
                ["Direction","Design guides people naturally toward contact, a booking or an enquiry."],
              ]).map(([title, detail], i) => <li className={styles.impression} key={title}>
                <div className={styles.impressionEdge} aria-hidden="true">
                  <span>0{i+1}</span><span className={styles.inkSwatch} data-ink-swatch={i} />
                </div>
                <h3>{title}</h3><p>{detail}</p>
              </li>)}
            </ol>
          </section>

          <section className={styles.approach} id="approach" aria-labelledby="approach-title">
            <div className={styles.approachInner}>
              <div className={styles.printMethod}>
                <div className={styles.printFolio}><p className={styles.eyebrow}><span />{lang === "ro" ? "Cum lucrăm" : "How we work"}</p><span aria-hidden="true">02 / 03</span></div>
                <h2 id="approach-title">{t.methodTitle}<br/><em>{t.methodItalic}</em></h2>
                <Link href={`/${lang}/services`} className={styles.printAction}>{t.stepsLink} <span className={styles.printArrow} aria-hidden="true" /></Link>
                <div className={styles.imprint} data-print-imprint aria-hidden="true">
                  <svg viewBox="0 0 960 560" preserveAspectRatio="xMidYMid meet" fill="none" focusable="false" data-motion-trace>
                    <path data-motion-ink pathLength="1" d="M22 448 C163 482 242 340 384 289 C554 216 568 111 736 119 C876 128 802 251 718 195 C655 153 723 92 816 84 C865 80 898 65 938 29" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  </svg>
                </div>
              </div>
              <ol>
                {t.steps.map(([title, detail], i) => <li key={title}><span aria-hidden="true">0{i+1}</span><div><h3>{title}</h3><p>{detail}</p></div></li>)}
              </ol>
            </div>
          </section>
          <section className={styles.end} id="next-story" aria-labelledby="contact-title">
            <div className={styles.printFolio}><p className={styles.eyebrow}><span />{lang === "ro" ? "Următoarea poveste" : "The next story"}</p><span aria-hidden="true">03 / 03</span></div>
            <h2 id="contact-title">{t.close} <em>{t.closeItalic}</em></h2>
            <p className={styles.printInvite}>{lang === "ro" ? "Găsim o direcție clară pentru un site care le vorbește clienților tăi." : "We’ll find a clear direction for a website that speaks to your customers."}</p>
            <Link className={styles.printSeal} href={contact}>{t.contact} <span className={styles.printArrow} aria-hidden="true" /></Link>
            <svg className={styles.printSignature} viewBox="0 0 820 400" fill="none" aria-hidden="true" focusable="false" data-motion-trace>
              <path data-motion-ink pathLength="1" d="M817 46 C693 -11 582 19 550 105 C513 192 633 252 669 175 C704 103 598 91 542 164 C482 227 440 328 302 336 C199 344 163 295 102 329 C63 350 51 366 7 367" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              <circle cx="7" cy="367" r="3" fill="currentColor" />
            </svg>
          </section>
        </div>
      </main>
      <StoryFooter lang={lang} showInvitation={false} />
    </div>
  );
}
