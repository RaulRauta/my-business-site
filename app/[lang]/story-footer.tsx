import StudioArrow from "./studio-arrow";
import Link from "next/link";
import { copy, type StoryLanguage } from "@/lib/story-flow";
import { studioNavigation } from "./story-header";
import styles from "./story-home.module.css";

export default function StoryFooter({lang, showInvitation = true, strapline}: {lang: StoryLanguage; showInvitation?: boolean; strapline?: string}) {
  const ro = lang === "ro";
  return (
    <footer className={styles.studioFooter}>
      {showInvitation && <div className={styles.footerIntro}>
        <div><p className={styles.eyebrow}><span />{ro ? "Următorul pas" : "Next step"}</p><strong>{ro ? "Ai o idee de site? Hai să-i dăm formă." : "Have a website idea? Let’s shape it."}</strong><p>{ro ? "Spune-ne ce faci. Găsim o direcție clară pentru un site rapid și ușor de folosit, care le vorbește clienților tăi." : "Tell us what you do. We’ll find a clear direction for a fast, easy-to-use site that speaks to your customers."}</p></div>
        <Link href={`/${lang}/contact`} className={styles.button}>{copy[lang].contact} <StudioArrow /></Link>
      </div>}
      <div className={styles.footerGrid}>
        <div><Link href={`/${lang}`}><strong>FlowCraft Studio</strong></Link><p>{strapline ?? (ro ? "Design și dezvoltare web. Site-uri gândite să transforme vizitatorii în clienți." : "Web design and development. Websites designed to turn visitors into customers.")}</p></div>
        <nav aria-label={ro ? "Navigare în subsol" : "Footer navigation"}>
          {studioNavigation.map(([slug,r,e]) => <Link key={slug} href={`/${lang}/${slug}`}>{ro?r:e}</Link>)}
        </nav>
        <div><Link href={`/${lang}/contact`}>Contact</Link><br/><a href="mailto:raulflorinrauta@gmail.com">raulflorinrauta@gmail.com</a></div>
      </div>
      <div className={styles.footerEnd}><span>© {new Date().getFullYear()} FlowCraft Studio. {ro ? "Toate drepturile rezervate." : "All rights reserved."}</span><span>{ro?"Creat cu grijă de FlowCraft Studio.":"Crafted by FlowCraft Studio."}</span><a href="#top">{copy[lang].top} <StudioArrow direction="up" /></a></div>
    </footer>
  );
}
