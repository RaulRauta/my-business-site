import Link from "next/link";
import { notFound } from "next/navigation";
import StoryHeader from "../story-header";
import StoryFooter from "../story-footer";
import { copy } from "@/lib/story-flow";
import styles from "../story-home.module.css";
import about from "./about.module.css";

type Lang = "ro" | "en";

type WorkItem = {
  title: string;
  text: string;
};

type MatterItem = {
  title: string;
  text: string;
};

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: Lang }>;
}) {
  const { lang } = await params;
  if (lang !== "ro" && lang !== "en") notFound();

  const t = {
    ro: {
      badge: "Despre studio",
      title:
        "Experiențe digitale construite cu structură, detaliu și atmosferă.",
      subtitle:
        "FlowCraftStudio creează website-uri moderne, orientate spre prezentare, încredere, claritate și experiențe mobile-first.",
      cta: "Începe un proiect",
      secondary: "Explorează proiectele",

      studioNote: {
        badge: "FlowCraftStudio",
        title: "Un studio mic, cu standarde clare.",
        text: "Fiecare proiect este tratat ca o experiență completă: mesaj, ritm vizual, interacțiune, mobil și detaliile care fac un site să pară intenționat.",
        items: ["claritate", "structură", "atmosferă", "polish"],
      },

      what: {
        badge: "Ce este FlowCraftStudio",
        title: "O abordare atentă pentru prima impresie digitală.",
        text: "Un website este adesea primul loc în care cineva îți judecă business-ul. Prezentarea influențează încrederea, iar detaliile schimbă felul în care oamenii percep calitatea. De aceea, un site bun nu este doar vizual. Are structură, ritm, claritate și o direcție care ajută vizitatorul să înțeleagă repede unde se află și de ce merită să rămână.",
      },

      work: {
        badge: "Cum lucrez",
        title: "Structură înainte de decor. Experiență înainte de efect.",
        text: "Fiecare decizie pornește de la business, public și obiectiv. Designul vine după ce direcția este clară, iar interacțiunile sunt folosite pentru a susține experiența, nu pentru a acoperi lipsa de structură.",
        items: [
          {
            title: "Construit în jurul business-ului",
            text: "Nu forțez proiectul într-un layout generic. Structura pornește de la ofertă, public și acțiunea pe care site-ul trebuie să o susțină.",
          },
          {
            title: "Gândire mobile-first",
            text: "Telefonul este tratat ca experiență principală, cu spacing, ierarhie și acțiuni clare pentru ecrane mici.",
          },
          {
            title: "Flow și claritate",
            text: "Secțiunile sunt așezate ca o conversație coerentă, astfel încât vizitatorul să înțeleagă rapid valoarea.",
          },
          {
            title: "Interacțiuni finisate",
            text: "Animațiile, hover-urile și tranzițiile rămân subtile, controlate și aliniate cu identitatea proiectului.",
          },
        ] as WorkItem[],
      },

      matters: {
        badge: "Ce contează",
        title: "Standardele care țin experiența curată.",
        items: [
          {
            title: "Claritate",
            text: "Mesajul trebuie să fie ușor de înțeles.",
          },
          {
            title: "Structură",
            text: "Fiecare secțiune are un rol precis.",
          },
          {
            title: "Atmosferă",
            text: "Vizualul trebuie să susțină percepția brandului.",
          },
          {
            title: "Mobil",
            text: "Experiența pe telefon trebuie să se simtă naturală.",
          },
          {
            title: "Performanță",
            text: "Site-ul trebuie să fie rapid și curat.",
          },
          {
            title: "Ritm vizual",
            text: "Spațiul, contrastul și ierarhia trebuie să respire.",
          },
          {
            title: "Prima impresie",
            text: "Primele secunde influențează încrederea.",
          },
          {
            title: "Detalii",
            text: "Polish-ul face diferența dintre decent și memorabil.",
          },
        ] as MatterItem[],
      },

      details: {
        badge: "De ce detaliile contează",
        title: "Oamenii simt când un site este construit intenționat.",
        text: "Utilizatorii judecă repede. Un spacing grăbit, un buton neclar sau o experiență slabă pe mobil pot schimba percepția înainte ca cineva să citească tot conținutul. Un website bine construit creează încredere prin felul în care se mișcă, respiră și conduce atenția. Nu trebuie să fie zgomotos. Trebuie să pară sigur pe el.",
        points: [
          "Prezentarea influențează încrederea.",
          "Experiența pe mobil decide deseori prima impresie.",
          "Claritatea ajută oamenii să acționeze fără fricțiune.",
        ],
      },

      final: {
        title: "Construit ca să îți reprezinte business-ul corect.",
        text: "FlowCraftStudio creează experiențe digitale moderne, gândite să se simtă intenționate, finisate și memorabile.",
        primary: "Începe un proiect",
        secondary: "Explorează proiectele",
      },
    },

    en: {
      badge: "About the studio",
      title: "Digital experiences built with structure, detail and atmosphere.",
      subtitle:
        "FlowCraftStudio creates modern websites focused on presentation, trust, clarity and mobile-first experiences.",
      cta: "Start a project",
      secondary: "Explore projects",

      studioNote: {
        badge: "FlowCraftStudio",
        title: "A small studio with clear standards.",
        text: "Every project is treated as a complete experience: message, visual rhythm, interaction, mobile behavior and the details that make a website feel intentional.",
        items: ["clarity", "structure", "atmosphere", "polish"],
      },

      what: {
        badge: "What FlowCraftStudio is",
        title: "A careful approach to the first digital impression.",
        text: "A website is often the first place where someone judges your business. Presentation shapes trust, and details change how people perceive quality. That is why a good website is not only visual. It has structure, rhythm, clarity and a direction that helps visitors understand where they are and why they should stay.",
      },

      work: {
        badge: "How I work",
        title: "Structure before decoration. Experience before effects.",
        text: "Every decision starts with the business, audience and goal. Design comes after the direction is clear, and interactions are used to support the experience, not to cover a lack of structure.",
        items: [
          {
            title: "Built around the business",
            text: "The project is not forced into a generic layout. The structure starts from the offer, audience and action the website needs to support.",
          },
          {
            title: "Mobile-first thinking",
            text: "The phone is treated as a primary experience, with spacing, hierarchy and clear actions for small screens.",
          },
          {
            title: "Flow and clarity",
            text: "Sections are arranged like a coherent conversation, helping visitors understand the value quickly.",
          },
          {
            title: "Polished interactions",
            text: "Animations, hover states and transitions stay subtle, controlled and aligned with the identity of the project.",
          },
        ] as WorkItem[],
      },

      matters: {
        badge: "What matters",
        title: "The standards that keep the experience clean.",
        items: [
          {
            title: "Clarity",
            text: "The message should be easy to understand.",
          },
          {
            title: "Structure",
            text: "Every section needs a precise role.",
          },
          {
            title: "Atmosphere",
            text: "The visuals should support brand perception.",
          },
          {
            title: "Mobile",
            text: "The phone experience should feel natural.",
          },
          {
            title: "Performance",
            text: "The website should feel fast and clean.",
          },
          {
            title: "Visual rhythm",
            text: "Space, contrast and hierarchy need room to breathe.",
          },
          {
            title: "First impression",
            text: "The first seconds influence trust.",
          },
          {
            title: "Details",
            text: "Polish separates decent from memorable.",
          },
        ] as MatterItem[],
      },

      details: {
        badge: "Why details matter",
        title: "People can feel when a website is built with intention.",
        text: "Users judge quickly. Rushed spacing, an unclear button or a weak mobile experience can shift perception before someone reads all the content. A well-crafted website builds trust through how it moves, breathes and guides attention. It does not need to be loud. It needs to feel sure of itself.",
        points: [
          "Presentation influences trust.",
          "Mobile experience often shapes the first impression.",
          "Clarity helps people act without friction.",
        ],
      },

      final: {
        title: "Built to represent your business properly.",
        text: "FlowCraftStudio creates modern digital experiences designed to feel intentional, polished and memorable.",
        primary: "Start a project",
        secondary: "Explore projects",
      },
    },
  }[lang];

  return (
    <div className={styles.page} data-story-home data-story-view="about" data-lang={lang} id="top">
      <a className={styles.skip} href="#content">{copy[lang].skip}</a>
      <StoryHeader lang={lang} section="about" />
      <main className={styles.inner} id="content" tabIndex={-1}>
        <section className={`${styles.subHero} ${about.opening}`} aria-labelledby="headline">
          <div>
            <p className={styles.eyebrow}><span />{t.badge}</p>
            <h1 id="headline">{t.title}</h1>
            <p className={about.lead}>{t.subtitle}</p>
            <div className={about.actions}>
              <Link className={styles.button} href={`/${lang}/contact`}>{t.cta}</Link>
              <Link className={styles.textLink} href={`/${lang}/projects`}>{t.secondary}</Link>
            </div>
          </div>
          <div className={`${styles.sectionCard} ${about.note}`}>
            <p className={styles.eyebrow}><span />{t.studioNote.badge}</p>
            <h2>{t.studioNote.title}</h2><p>{t.studioNote.text}</p>
            <ul>{t.studioNote.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </section>

        <div className={about.spine} data-motion-track>
          <section className={about.row} data-motion-stop aria-labelledby="what-title">
            <div><p className={styles.eyebrow}><span />{t.what.badge}</p><h2 id="what-title">{t.what.title}</h2></div>
            <p className={about.lead}>{t.what.text}</p>
          </section>
          <section className={about.row} data-motion-stop aria-labelledby="work-title">
            <div><p className={styles.eyebrow}><span />{t.work.badge}</p><h2 id="work-title">{t.work.title}</h2><p className={about.lead}>{t.work.text}</p></div>
            <ol className={about.workList}>
              {t.work.items.map((item, i) => <li key={item.title}><span aria-hidden="true">0{i+1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></li>)}
            </ol>
          </section>
          <section className={about.row} data-motion-stop aria-labelledby="values-title">
            <div><p className={styles.eyebrow}><span />{t.matters.badge}</p><h2 id="values-title">{t.matters.title}</h2></div>
            <div className={about.values}>{t.matters.items.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
          </section>
          <section className={about.row} data-motion-stop aria-labelledby="details-title">
            <div><p className={styles.eyebrow}><span />{t.details.badge}</p><h2 id="details-title">{t.details.title}</h2></div>
            <div><p className={about.lead}>{t.details.text}</p><ul className={about.points}>{t.details.points.map(point => <li key={point}>{point}</li>)}</ul></div>
          </section>
        </div>
        <section className={`${styles.sectionCard} ${about.final}`} aria-labelledby="next-title">
          <p className={styles.eyebrow}><span />{lang === "ro" ? "Firul continuă" : "The thread continues"}</p>
          <h2 id="next-title">{t.final.title}</h2><p className={about.lead}>{t.final.text}</p>
          <div className={about.actions}>
            <Link className={styles.button} href={`/${lang}/contact`}>{t.final.primary}</Link>
            <Link className={styles.textLink} href={`/${lang}/projects`}>{t.final.secondary}</Link>
          </div>
        </section>
      </main>
      <StoryFooter lang={lang} />
    </div>
  );
}
