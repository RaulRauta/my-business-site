import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { copy, type StoryLanguage } from "@/lib/story-flow";
import styles from "./matrita-nav-flow.module.css";

export type StudioSection = "home" | "projects" | "services" | "process" | "about" | "contact";
export const studioNavigation = [
  ["projects", "Proiecte", "Projects"],
  ["services", "Servicii", "Services"],
  ["process", "Proces", "Process"],
  ["about", "Despre", "About"],
] as const;

export default function StoryHeader({lang, section = "home", onProjects = false}: {lang: StoryLanguage; section?: StudioSection; onProjects?: boolean}) {
  const activeSection = onProjects ? "projects" : section;
  const t = copy[lang];
  const contact = `/${lang}/contact`;
  const opposite = lang === "ro" ? "en" : "ro";
  return (
    <header className={styles.header} data-matrita-navbar>
      <Script src="/story-first/studio-motion.js" strategy="afterInteractive" />
      <Link href={`/${lang}`} className={styles.brand} aria-label="FlowCraft Studio" aria-current={activeSection === "home" ? "page" : undefined}>
        <span className={styles.mark}><Image src="/story-first/flowcraft-mark.webp" alt="" width={24} height={28} unoptimized /></span>
        <span className={styles.wordmark}>FlowCraft<small>STUDIO</small></span>
      </Link>
      <nav className={styles.nav} aria-label={t.nav}>
        {studioNavigation.map(([slug,ro,en]) => (
          <Link key={slug} href={`/${lang}/${slug}`} aria-current={activeSection === slug ? "page" : undefined}>{lang === "ro" ? ro : en}</Link>
        ))}
      </nav>
      <div className={styles.actions}>
        <Link className={styles.language} href={`/${opposite}${activeSection === "home" ? "" : `/${activeSection}`}`} data-lang-switch lang={opposite} aria-label={lang === "ro" ? "English" : "Română"}>{opposite.toUpperCase()}</Link>
        <Link className={styles.contact} href={contact} aria-current={activeSection === "contact" ? "page" : undefined}>
          <span className={styles.wideLabel}>{t.contact}</span><span className={styles.shortLabel}>Contact</span>
          <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true" focusable="false" fill="none">
            <path d="M3 13 13 3M5 3h8v8" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </header>
  );
}
