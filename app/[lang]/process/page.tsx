import StudioArrow from "../studio-arrow";
import Link from "next/link";
import StoryHeader from "../story-header";
import StoryFooter from "../story-footer";
import styles from "../story-home.module.css";
import process from "./process.module.css";
import { notFound } from "next/navigation";

type Lang = "ro" | "en";

type JourneyStep = {
  number: string;
  title: string;
  kicker: string;
  text: string;
  points: string[];
};

type Expectation = {
  title: string;
  text: string;
};

type Principle = {
  title: string;
  text: string;
};

export default async function ProcessPage({
  params,
}: {
  params: Promise<{ lang: Lang }>;
}) {
  const { lang } = await params;
  if (lang !== "ro" && lang !== "en") notFound();

  const t = {
    ro: {
      badge: "Proces",
      title: "Fiecare experiență memorabilă începe cu un proces clar.",
      subtitle:
        "Construim site-uri prin colaborare, structură și atenție la detalii, de la prima conversație până la lansare.",
      cta: "Începe un proiect",
      secondary: "Vezi proiectele",

      studioCard: {
        badge: "FlowCraftStudio method",
        title: "Un workflow de studio, nu o listă grăbită de task-uri.",
        text: "Fiecare etapă are un rol: să clarifice, să construiască încredere și să ducă proiectul mai aproape de o experiență digitală completă.",
        items: ["strategie", "claritate", "design", "polish"],
      },

      intro: {
        badge: "Filosofie",
        title: "Mai mult decât construirea unui site.",
        text: "Un site bun nu înseamnă doar pagini frumoase. Înseamnă branding coerent, experiență pentru utilizator, structură orientată spre conversie, prezentare clară, încredere și detalii care se simt bine pe mobil.",
        highlights: [
          "Branding și prezentare",
          "Experiență mobile-first",
          "Structură pentru conversie",
          "Detalii finisate",
        ],
      },

      journey: {
        badge: "Journey",
        title: "Cum arată colaborarea, pas cu pas.",
        text: "Procesul este gândit ca o călătorie clară. Știi ce se întâmplă, de ce se întâmplă și ce rol are fiecare etapă în rezultatul final.",
        steps: [
          {
            number: "01",
            title: "Discovery & Vision",
            kicker: "Înțelegem direcția",
            text: "Începem cu business-ul, obiectivele, publicul, stilul dorit și lucrurile care fac oferta ta diferită.",
            points: [
              "obiective clare",
              "public țintă",
              "direcție de stil",
              "puncte de diferențiere",
            ],
          },
          {
            number: "02",
            title: "Structure & Planning",
            kicker: "Construim arhitectura",
            text: "Planificăm paginile, secțiunile, mesajele și flow-ul utilizatorului, cu gândire mobile-first de la început.",
            points: [
              "pagini și secțiuni",
              "direcție de conținut",
              "flow pentru utilizator",
              "arhitectură clară",
            ],
          },
          {
            number: "03",
            title: "Design Direction",
            kicker: "Dăm formă atmosferei",
            text: "Stabilim direcția vizuală: tipografie, spațiere, culori, ritm și senzația interactivă a site-ului.",
            points: [
              "identitate vizuală",
              "tipografie",
              "spacing",
              "atmosferă",
            ],
          },
          {
            number: "04",
            title: "Development",
            kicker: "Transformăm direcția în produs",
            text: "Implementăm site-ul responsive, cu performanță bună, interacțiuni fluide, animații moderne și structură optimizată.",
            points: [
              "implementare responsive",
              "performanță",
              "interacțiuni fluide",
              "optimizare",
            ],
          },
          {
            number: "05",
            title: "Feedback & Refinement",
            kicker: "Rafinăm până se simte complet",
            text: "Revizuim împreună, ajustăm secțiuni, rafinăm detalii, îmbunătățim interacțiuni și facem experiența să pară finisată.",
            points: [
              "review colaborativ",
              "detalii vizuale",
              "secțiuni îmbunătățite",
              "polish final",
            ],
          },
          {
            number: "06",
            title: "Launch & Support",
            kicker: "Pregătim lansarea",
            text: "Facem verificările finale, publicăm site-ul, pregătim lansarea și discutăm următorii pași pentru scalare.",
            points: [
              "deployment",
              "testare finală",
              "ghidare post-lansare",
              "scalabilitate",
            ],
          },
        ] as JourneyStep[],
      },

      expectations: {
        badge: "Ce poți aștepta",
        title: "O colaborare structurată, clară și atentă la detalii.",
        items: [
          {
            title: "Comunicare clară",
            text: "Știi unde suntem în proiect, ce urmează și ce decizii trebuie luate.",
          },
          {
            title: "Workflow transparent",
            text: "Fiecare etapă are un scop și contribuie direct la calitatea rezultatului final.",
          },
          {
            title: "Abordare mobile-first",
            text: "Experiența pe telefon este tratată ca o prioritate, nu ca o adaptare rapidă.",
          },
          {
            title: "Atenție la detalii",
            text: "Spacing, contraste, microinteracțiuni și ritm vizual sunt rafinate atent.",
          },
          {
            title: "Experiențe rapide și moderne",
            text: "Structură curată, încărcare rapidă și o navigare care se simte naturală.",
          },
          {
            title: "Colaborare flexibilă",
            text: "Procesul rămâne structurat, dar se adaptează la nevoile reale ale proiectului.",
          },
        ] as Expectation[],
      },

      why: {
        badge: "De ce contează",
        title:
          "Structura schimbă felul în care oamenii îți percep business-ul.",
        text: "Utilizatorii judecă rapid. Un site grăbit poate părea neclar, generic sau nesigur. Un proces bun creează o experiență coerentă, în care brandul, mesajul, mobilul și detaliile lucrează împreună.",
        principles: [
          {
            title: "Brandul se simte în detalii",
            text: "Fonturile, spațiul, ritmul și tonul vizual afectează imediat percepția.",
          },
          {
            title: "Mobilul decide prima impresie",
            text: "Pentru mulți vizitatori, telefonul este prima interacțiune reală cu business-ul.",
          },
          {
            title: "Claritatea creează încredere",
            text: "O structură simplă și bine gândită ajută oamenii să înțeleagă repede de ce să te aleagă.",
          },
        ] as Principle[],
      },

      final: {
        title: "Hai să construim ceva ce clienții tăi își amintesc.",
        text: "FlowCraftStudio creează experiențe digitale construite să îți reprezinte business-ul la cel mai bun nivel.",
        primary: "Începe un proiect",
        secondary: "Vezi proiectele",
      },
    },

    en: {
      badge: "Process",
      title: "Every memorable experience starts with a clear process.",
      subtitle:
        "We build websites through collaboration, structure and attention to detail, from the first conversation to launch.",
      cta: "Start a project",
      secondary: "View projects",

      studioCard: {
        badge: "FlowCraftStudio method",
        title: "A studio workflow, not a rushed checklist.",
        text: "Every stage has a role: clarify, build trust and move the project closer to a complete digital experience.",
        items: ["strategy", "clarity", "design", "polish"],
      },

      intro: {
        badge: "Philosophy",
        title: "More than just building a website.",
        text: "A strong website is not just a set of good-looking pages. It means coherent branding, user experience, conversion-focused structure, clear presentation, trust and details that feel right on mobile.",
        highlights: [
          "Branding and presentation",
          "Mobile-first experience",
          "Conversion structure",
          "Polished details",
        ],
      },

      journey: {
        badge: "Journey",
        title: "How the collaboration works, step by step.",
        text: "The process is shaped as a clear journey. You know what happens, why it happens and how each stage contributes to the final result.",
        steps: [
          {
            number: "01",
            title: "Discovery & Vision",
            kicker: "Understanding the direction",
            text: "We start with the business, goals, audience, desired style and what makes your offer different.",
            points: [
              "clear goals",
              "target audience",
              "style direction",
              "points of difference",
            ],
          },
          {
            number: "02",
            title: "Structure & Planning",
            kicker: "Building the architecture",
            text: "We plan the pages, sections, messages and user flow, with mobile-first thinking from the start.",
            points: [
              "pages and sections",
              "content direction",
              "user flow",
              "clear architecture",
            ],
          },
          {
            number: "03",
            title: "Design Direction",
            kicker: "Shaping the atmosphere",
            text: "We define the visual direction: typography, spacing, colors, rhythm and the interactive feeling of the website.",
            points: ["visual identity", "typography", "spacing", "atmosphere"],
          },
          {
            number: "04",
            title: "Development",
            kicker: "Turning direction into product",
            text: "We implement the responsive website with good performance, smooth interactions, modern animations and optimized structure.",
            points: [
              "responsive implementation",
              "performance",
              "smooth interactions",
              "optimization",
            ],
          },
          {
            number: "05",
            title: "Feedback & Refinement",
            kicker: "Refining until it feels complete",
            text: "We review together, adjust sections, polish details, improve interactions and make the experience feel finished.",
            points: [
              "collaborative review",
              "visual details",
              "improved sections",
              "final polish",
            ],
          },
          {
            number: "06",
            title: "Launch & Support",
            kicker: "Preparing the launch",
            text: "We run final checks, publish the website, prepare the launch and discuss the next steps for future scaling.",
            points: [
              "deployment",
              "final testing",
              "post-launch guidance",
              "scalability",
            ],
          },
        ] as JourneyStep[],
      },

      expectations: {
        badge: "What clients can expect",
        title: "A structured collaboration with clarity and care.",
        items: [
          {
            title: "Clear communication",
            text: "You know where the project stands, what comes next and which decisions need to be made.",
          },
          {
            title: "Transparent workflow",
            text: "Every stage has a purpose and contributes directly to the quality of the final result.",
          },
          {
            title: "Mobile-first approach",
            text: "The phone experience is treated as a priority, not as a quick adjustment.",
          },
          {
            title: "Attention to detail",
            text: "Spacing, contrast, microinteractions and visual rhythm are carefully refined.",
          },
          {
            title: "Fast modern experiences",
            text: "Clean structure, fast loading and navigation that feels natural.",
          },
          {
            title: "Flexible collaboration",
            text: "The process stays structured, but adapts to the real needs of the project.",
          },
        ] as Expectation[],
      },

      why: {
        badge: "Why it matters",
        title: "Structure changes how people perceive your business.",
        text: "Users judge quickly. A rushed website can feel unclear, generic or unreliable. A good process creates a coherent experience where brand, message, mobile behavior and details work together.",
        principles: [
          {
            title: "Brand lives in the details",
            text: "Fonts, spacing, rhythm and visual tone immediately affect perception.",
          },
          {
            title: "Mobile shapes the first impression",
            text: "For many visitors, the phone is the first real interaction with your business.",
          },
          {
            title: "Clarity builds trust",
            text: "A simple, thoughtful structure helps people quickly understand why they should choose you.",
          },
        ] as Principle[],
      },

      final: {
        title: "Let’s build something your customers remember.",
        text: "FlowCraftStudio creates digital experiences designed to represent your business at its best.",
        primary: "Start a project",
        secondary: "View projects",
      },
    },
  }[lang];

  const isRo = lang === "ro";
  const actions = (primary: string, secondary: string) => (
    <div className={process.actions}>
      <Link href={`/${lang}/contact`} className={styles.button}>{primary} <StudioArrow /></Link>
      <Link href={`/${lang}/projects`} className={styles.textLink}>{secondary} <StudioArrow /></Link>
    </div>
  );

  return (
    <div className={styles.page} data-story-home data-story-view="process" data-lang={lang} id="top">
      <a href="#content" className={styles.skip}>{isRo ? "Sari la conținut" : "Skip to content"}</a>
      <StoryHeader lang={lang} section="process" />
      <main className={process.main} id="content" tabIndex={-1}>
        <section className={process.hero} aria-labelledby="process-title">
          <div>
            <p className={styles.eyebrow}><span />{t.badge}</p>
            <h1 id="process-title">{t.title}</h1>
            <p className={process.lead}>{t.subtitle}</p>
            {actions(t.cta,t.secondary)}
          </div>
          <div className={process.instrument}>
            <p className={styles.eyebrow}><span />{t.studioCard.badge}</p>
            <h2>{t.studioCard.title}</h2>
            <p>{t.studioCard.text}</p>
            <ul className={process.ports}>
              {t.studioCard.items.map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </section>

        <section className={process.band}>
          <div>
            <p className={styles.eyebrow}><span />{t.intro.badge}</p>
            <h2>{t.intro.title}</h2>
          </div>
          <div>
            <p>{t.intro.text}</p>
            <ul className={process.checks}>
              {t.intro.highlights.map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </section>

        <section className={process.journey} aria-labelledby="journey-title">
          <p className={styles.eyebrow}><span />{t.journey.badge}</p>
          <h2 id="journey-title">{t.journey.title}</h2>
          <p className={process.lead}>{t.journey.text}</p>
          <nav aria-label={isRo ? "Etapele proiectului" : "Project stages"}>
            <ol className={process.map}>
              {t.journey.steps.map(step => <li key={step.number}>
                <a href={`#process-step-${step.number}`}><span aria-hidden="true">{step.number}</span>{step.title}</a>
              </li>)}
            </ol>
          </nav>
          <ol className={process.route} data-motion-track>
            {t.journey.steps.map(step => <li className={process.stop} data-motion-stop key={step.number} id={`process-step-${step.number}`}>
              <span className={process.node} aria-hidden="true">{step.number}</span>
              <article>
                <p className={styles.eyebrow}>{step.kicker}</p>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <ul className={process.points}>{step.points.map(point => <li key={point}>{point}</li>)}</ul>
              </article>
            </li>)}
          </ol>
        </section>

        <section className={process.entries}>
          <p className={styles.eyebrow}><span />{t.expectations.badge}</p>
          <h2>{t.expectations.title}</h2>
          <div className={process.grid}>
            {t.expectations.items.map((item,index) => <article key={item.title}>
              <span aria-hidden="true">{String(index+1).padStart(2,"0")}</span>
              <h3>{item.title}</h3><p>{item.text}</p>
            </article>)}
          </div>
        </section>

        <section className={process.band}>
          <div>
            <p className={styles.eyebrow}><span />{t.why.badge}</p>
            <h2>{t.why.title}</h2><p>{t.why.text}</p>
          </div>
          <div className={process.principles}>
            {t.why.principles.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}
          </div>
        </section>

        <section className={process.end}>
          <h2>{t.final.title}</h2>
          <p>{t.final.text}</p>
          {actions(t.final.primary,t.final.secondary)}
        </section>
      </main>
      <StoryFooter lang={lang} />
    </div>
  );
}
