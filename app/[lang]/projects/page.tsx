import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { copy, work } from "@/lib/story-flow";
import { getStudioDemos } from "@/lib/studio-demo-copy";
import StoryFooter from "../story-footer";
import StoryHeader from "../story-header";
import styles from "../story-home.module.css";

type Props = { params: Promise<{lang: string}> };

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {lang} = await params;
  if (lang !== "ro" && lang !== "en") notFound();
  const t = projectCopy[lang];
  return { title: t.meta, description: t.intro, alternates:{canonical:`/${lang}/projects`,languages:{ro:"/ro/projects",en:"/en/projects"}} };
}

export default async function ProjectsPage({params}: Props) {
  const {lang} = await params;
  if (lang !== "ro" && lang !== "en") notFound();
  const t = copy[lang];
  const ep = projectCopy[lang];
  const lab = getStudioDemos(lang);
  const stageIds = ["story-arta", "story-zeph", "story-aha", "approach", "next-story"];
  const contact = `/${lang}/contact`;
  return (
    <div className={styles.page} data-story-home data-story-view="projects" data-lang={lang} id="top">
      <Script src="/story-first/flow-trail.js" strategy="afterInteractive" />
      <a className={styles.skip} href="#content">{t.skip}</a>
      <StoryHeader lang={lang} onProjects />
      <main id="content" tabIndex={-1}>
        <section className={styles.projectHero} aria-labelledby="headline">
          <div>
            <p className={styles.eyebrow}><span />{ep.meta} · FlowCraft Studio</p>
            <h1 id="headline">{t.workTitle}<br/><em>{t.workItalic}</em></h1>
          </div>
          <div><p>{ep.intro}</p><Link className={styles.textLink} href={`/${lang}`}>{ep.home} <span aria-hidden="true">↖︎</span></Link></div>
        </section>
        <div className={styles.routeIntro}>
          <div className={styles.routeSignal} data-motion-trace aria-hidden="true">
            <svg viewBox="0 0 540 90" preserveAspectRatio="none" fill="none">
              <path data-motion-ink pathLength="1" d="M540 1 H330 L270 45 H116 L66 89 H0" stroke="currentColor" vectorEffect="non-scaling-stroke"/>
              <path data-motion-ink pathLength="1" d="M540 12 H340 L280 56 H134 L84 89" stroke="currentColor" strokeOpacity=".31" vectorEffect="non-scaling-stroke"/>
            </svg>
          </div>
          <nav className={styles.routeNav} aria-label={t.routeLabel}>
            <p>{t.routeLabel}</p>
            <ol>
              {stageIds.map((id,i) => <li key={id}><a href={`#${id}`} data-flow-link><span>0{i+1}</span> {t.routeStages[i]}</a></li>)}
            </ol>
          </nav>
        </div>

        <div className={styles.trail} data-flow-trail>
          <div className={styles.wire} aria-hidden="true"/>
        <section className={styles.projects} id="projects" aria-labelledby="projects-title">
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}><span />{t.selected}</p>
            <h2 id="projects-title">{ep.works}</h2>
            <p>{t.workIntro}</p>
          </div>
          <div className={styles.workGrid}>
            {work.map((entry,i) => <article className={styles.card} key={entry.id} id={`story-${entry.id}`} data-flow-stage>
              <span className={styles.junction} aria-hidden="true">0{i+1}</span>
              <div className={styles.cardImage}>
                <Image src={`/story-first/${entry.id}.webp`} alt={entry[lang].alt} width={760} height={600} unoptimized sizes="(max-width: 720px) 90vw, (max-width: 1000px) 45vw, 30vw"/>
              </div>
              <div className={styles.cardCopy}><p className={styles.type}>{entry[lang].type}</p>
              <h3>{entry.name}</h3>
              <p className={styles.hook}>{entry[lang].line}</p>
              <p className={styles.cardText}>{entry[lang].text}</p>
              <dl className={styles.caseDetail}>
                <div><dt>{ep.choice}</dt><dd>{ep.details[i][0]}</dd></div>
                <div><dt>{ep.use}</dt><dd>{ep.details[i][1]}</dd></div>
              </dl>
              <p className={styles.principle}><strong>{t.principle}</strong>{t.lessons[i]}</p>
              <div className={styles.caseLinks}><a className={styles.textLink} href={entry.url} aria-label={`${t.visit} ${entry.name}`}>{t.visit} <span aria-hidden="true">↗︎</span></a>
              <a className={styles.nextCase} href={`#${stageIds[i+1]}`}>{t.nextStage} <span aria-hidden="true">↓</span></a></div></div>
            </article>)}
          </div>
        </section>

        <section className={styles.approach} id="approach" aria-labelledby="approach-title" data-flow-stage>
          <span className={styles.junction} aria-hidden="true">04</span>
          <div className={styles.approachInner}>
            <div>
              <p className={styles.eyebrow}><span />{t.method.replace(/^02/, "04")}</p>
              <h2 id="approach-title">{ep.shared[0]}<br/><em>{ep.shared[1]}</em></h2>
              <Link href={`/${lang}#approach`} className={styles.textLink}>{t.approach} <span aria-hidden="true">↗︎</span></Link>
            </div>
            <ol>
              {ep.sharedSteps.map(([title, detail], i) => <li key={title}><span aria-hidden="true">0{i+1}</span><div><h3>{title}</h3><p>{detail}</p></div></li>)}
            </ol>
          </div>
        </section>
        <section className={styles.end} id="next-story" aria-labelledby="contact-title" data-flow-stage>
          <span className={styles.junction} aria-hidden="true">05</span>
          <p className={styles.eyebrow}><span />{t.final.replace(/^03/, "05")}</p>
          <h2 id="contact-title">{t.close} <em>{t.closeItalic}</em></h2>
          <div className={styles.terminal} data-motion-trace>
            <svg viewBox="0 0 144 32" width="144" height="32" fill="none" aria-hidden="true">
              <path data-motion-ink pathLength="1" d="M1 30 H54 L75 15 H141 M1 22 H46 L67 7 H101" stroke="currentColor"/>
              <circle cx="141" cy="15" r="2" fill="currentColor"/>
            </svg>
            <Link className={styles.button} href={contact}>{t.contact} <span aria-hidden="true">↗︎</span></Link>
          </div>
        </section>
        </div>
        <section className={styles.lab} aria-labelledby="lab-title">
          <p className={styles.eyebrow}><span />Studio Lab</p>
          <h2 id="lab-title">{ep.lab}</h2>
          <p>{ep.labText}</p>
          <div className={styles.labIntro}>
            <p>{lab.subtitle}</p>
            <p>{lab.proof.join(" · ")}</p>
            <p>{lab.showroom.demoGridText}</p>
          </div>
          <div className={styles.labGrid}>
            {([...lab.demos,...lab.wip] as import("@/components/ProjectsShowroom").ShowroomProject[]).map(demo => {
              const featured = demo.slug === lab.featured.slug ? lab.featured : null;
              const shows = [...new Set([...demo.detail.shows, ...featured?.detail.shows ?? []])];
              const bestFor = [...new Set([...demo.detail.bestFor, ...featured?.detail.bestFor ?? []])];
              const chips = [...new Set([...demo.chips, ...featured?.chips ?? []])];
              return <article className={styles.sectionCard} key={demo.slug}>
                <p className={styles.type}>{demo.businessType} · {demo.badge}</p>
                <h3>{demo.title}</h3>
                <p>{demo.description}</p>
                <p className={styles.labChips}>{chips.join(" · ")}</p>
                <details>
                  <summary>{lab.showroom.details}</summary>
                  <dl className={styles.caseDetail}>
                    <div><dt>{lab.showroom.whatShows}</dt><dd>{shows.join(" · ")}</dd></div>
                    <div><dt>{lab.showroom.bestFor}</dt><dd>{bestFor.join(" · ")}</dd></div>
                    <div><dt>{demo.detail.miniTitle}</dt><dd>{demo.detail.miniText}</dd></div>
                    {featured && featured.detail.miniText !== demo.detail.miniText && <div><dt>{featured.detail.miniTitle}</dt><dd>{featured.detail.miniText}</dd></div>}
                  </dl>
                </details>
                <div className={styles.caseLinks}>
                  {!demo.disabledDemo && <a className={styles.textLink} href={demo.demoHref}>{lab.showroom.viewDemo} <span aria-hidden="true">↗︎</span></a>}
                  {demo.disabledDemo && <span className={styles.labStatus}>{lab.showroom.unavailableDemo}</span>}
                  {demo.detailsHref && <Link className={styles.textLink} href={demo.detailsHref}>{lab.showroom.details}</Link>}
                </div>
              </article>;
            })}
          </div>
          <p className={styles.labStatus}>{lab.showroom.wipTitle} {lab.showroom.wipText}</p>
        </section>
      </main>
      <StoryFooter lang={lang} />
    </div>
  );
}

const projectCopy = {
  ro:{
    meta:"Proiecte", home:"Înapoi la Acasă", works:"Proiecte lansate",
    intro:"Pornim de la munca oamenilor. Vezi cum a schimbat asta felul în care am construit fiecare site.",
    choice:"Ce am ales să facem", use:"Ce poți face pe site",
    details:[
      ["Am pus atelierul și lucrul făcut împreună în prim-plan, nu prezentarea formală a organizației.","Poți descoperi inițiativele, citi noutățile și afla cum să te implici ca voluntar."],
      ["Am lăsat fotografiile să spună cum arată locul, apoi am pus capacitatea și meniurile la îndemână.","Poți explora sala și trimite o cerere de disponibilitate pentru data ta, fără să confunzi cererea cu o rezervare."],
      ["Am construit magazinul în aceeași lume vizuală ca povestea berăriei, nu ca o pagină ruptă de restul site-ului.","Poți descoperi sortimentele, alege un mix și comanda. Echipa gestionează în spate catalogul, stocul și comenzile."],
    ],
    shared:["Stiluri diferite.","Același mod de lucru."],
    sharedSteps:[["Ce merită să vezi întâi?","La asociație, comunitatea. La Zephira, locul. La AHA, caracterul berăriei."],["Ce vrei să faci apoi?","Să te implici, să întrebi de o dată sau să alegi berile. Fiecare site îți dă un pas potrivit."],["Ce rămâne după lansare?","Un site care poate fi folosit în fiecare zi, nu doar arătat în portofoliu."]],
    lab:"Concepte de studio", labText:"Experimente și demo-uri. Le păstrăm separat de proiectele lansate.",
  },
  en:{
    meta:"Projects", home:"Back to home", works:"Launched projects",
    intro:"We start with the people behind the work. See how that shaped the way we built each site.",
    choice:"What we chose to build", use:"What you can do on the site",
    details:[
      ["We put the workshop and the work people do together up front, rather than opening with a formal introduction.","You can explore initiatives, read community updates and find out how to volunteer."],
      ["We let photographs show what the venue feels like, then made capacity and menus easy to find.","You can explore the venue and enquire about your date, without mistaking that enquiry for a confirmed booking."],
      ["We built the shop inside the brewery’s visual world instead of treating it as a separate experience.","You can explore the beers, choose a mixed pack and order. The brewery team can manage the catalogue, stock and orders behind the scenes."],
    ],
    shared:["Different styles.","The same way of working."],
    sharedSteps:[["What should you see first?","For the nonprofit, the people. For Zephira, the place. For AHA, the character of the brewery."],["What would you like to do next?","Get involved, ask about a date, or choose your beers. Each site makes the right next step clear."],["What stays after launch?","A site the team can use every day, not just something to show in a portfolio."]],
    lab:"Studio concepts", labText:"Demos and experiments, kept separate from launched client work.",
  },
} as const;
