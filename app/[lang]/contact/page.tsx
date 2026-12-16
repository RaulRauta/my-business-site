"use client";

import StudioArrow from "../studio-arrow";
import { use, useState } from "react";
import CustomSelect from "@/components/CustomSelect";
import { useSearchParams } from "next/navigation";
import CountryCodeSelect from "@/components/CountryCodeSelect";
import StoryHeader from "../story-header";
import StoryFooter from "../story-footer";
import shell from "../story-home.module.css";
import styles from "./contact.module.css";

type Lang = "ro" | "en";

export default function ContactPage({
  params,
}: {
  params: Promise<{ lang: Lang }>;
}) {
  const { lang } = use(params);
  const searchParams = useSearchParams();
  const selectedPackage = searchParams.get("package");
  const source = searchParams.get("source");

  const defaultService =
    selectedPackage === "start" || selectedPackage === "growth"
      ? lang === "ro"
        ? "Website nou"
        : "New website"
      : selectedPackage === "custom"
        ? lang === "ro"
          ? "Nu sunt sigur"
          : "Not sure"
        : "";

  const [service, setService] = useState(defaultService);
  const [serviceError, setServiceError] = useState("");
  const [countryCode, setCountryCode] = useState("+40");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const initialPackage =
    selectedPackage === "start" ||
    selectedPackage === "growth" ||
    selectedPackage === "custom"
      ? selectedPackage
      : "";

  const [chosenPackage, setChosenPackage] = useState<typeof initialPackage>(initialPackage);

  const t = {
    ro: {
      badge: "Contact",
      title: "Hai să vorbim despre site-ul tău.",
      subtitle:
        "Spune-mi ce business ai, ce vrei să obții și unde ești acum. Îți voi răspunde cu o direcție clară.",
      name: "Nume",
      email: "Email",
      phone: "Telefon",
      business: "Tip business",
      message: "Mesaj",
      button: "Trimite mesajul",
      loading: "Se trimite...",
      success: "Mesaj trimis cu succes. Îți voi răspunde cât de curând.",
      error: "A apărut o eroare. Încearcă din nou.",
      phoneError: "Număr invalid. Alege prefixul și introdu un număr valid.",
      serviceError: "Selectează ce ai nevoie.",
      sideTitle: "Ce se întâmplă după?",
      liveStatus: "Disponibil pentru proiecte noi",
      replyTime: "Răspuns de obicei în 24h",
      steps: [
        "Îmi trimiți detaliile despre business.",
        "Analizez ce ai nevoie.",
        "Îți răspund cu o propunere clară.",
      ],
    },
    en: {
      badge: "Contact",
      title: "Let’s talk about your website.",
      subtitle:
        "Tell me what business you have, what you want to achieve and where you are right now. I’ll reply with a clear direction.",
      name: "Name",
      email: "Email",
      phone: "Phone",
      business: "Business type",
      message: "Message",
      button: "Send message",
      loading: "Sending...",
      success: "Message sent successfully. I’ll get back to you soon.",
      error: "Something went wrong. Please try again.",
      phoneError: "Invalid number. Choose the prefix and enter a valid number.",
      serviceError: "Please select what you need.",
      sideTitle: "What happens next?",
      liveStatus: "Available for new projects",
      replyTime: "Usually replying within 24h",
      steps: [
        "You send me the details about your business.",
        "I analyze what you need.",
        "I reply with a clear proposal.",
      ],
    },
  }[lang];

  const packageInfo = {
    start: {
      label: "Start",
      ro: "Perfect pentru business-uri care au nevoie de un site clar, rapid și profesionist.",
      en: "Perfect for businesses that need a clear, fast and professional website.",
    },
    growth: {
      label: "Growth",
      ro: "Ideal pentru business-uri care vor o structură mai puternică și orientată spre conversie.",
      en: "Ideal for businesses that want a stronger, conversion-focused structure.",
    },
    custom: {
      label: "Custom",
      ro: "Pentru proiecte complexe, cu funcționalități și structură complet personalizate.",
      en: "For complex projects with fully custom structure and functionality.",
    },
  } as const;

  const selectedPackageInfo =
    selectedPackage === "start" ||
    selectedPackage === "growth" ||
    selectedPackage === "custom"
      ? packageInfo[selectedPackage]
      : null;
  const leadSource = source === "services" ? "services-page" : "direct-contact";
  const phonePlaceholders: Record<string, string> = {
    "+40": "712 345 678",
    "+44": "7911 123 456",
    "+353": "85 123 4567",
    "+49": "151 2345 6789",
    "+39": "312 345 6789",
    "+34": "612 345 678",
    "+33": "6 12 34 56 78",
    "+31": "6 12345678",
    "+32": "470 12 34 56",
    "+1": "202 555 0182",
  };
  const phoneLengths: Record<string, number> = {
    "+40": 9,
    "+44": 10,
    "+353": 9,
    "+49": 11,
    "+39": 10,
    "+34": 9,
    "+33": 9,
    "+31": 9,
    "+32": 9,
    "+1": 10,
  };

  const maxPhoneLength = phoneLengths[countryCode] || 15;
  const formatPhoneNumber = (value: string) => {
    const digits = value.replace(/\D/g, "");

    switch (countryCode) {
      case "+40":
      case "+34":
        return digits.replace(/(\d{3})(\d{3})(\d{0,3})/, "$1 $2 $3").trim();

      case "+44":
        return digits.replace(/(\d{4})(\d{3})(\d{0,3})/, "$1 $2 $3").trim();

      case "+353":
        return digits.replace(/(\d{2})(\d{3})(\d{0,4})/, "$1 $2 $3").trim();

      case "+49":
        return digits.replace(/(\d{3})(\d{4})(\d{0,4})/, "$1 $2 $3").trim();

      case "+39":
        return digits.replace(/(\d{3})(\d{3})(\d{0,4})/, "$1 $2 $3").trim();

      case "+33":
        return digits
          .replace(/(\d{1})(\d{2})(\d{2})(\d{2})(\d{0,2})/, "$1 $2 $3 $4 $5")
          .trim();

      case "+31":
        return digits.replace(/(\d{1})(\d{4})(\d{0,4})/, "$1 $2 $3").trim();

      case "+32":
        return digits
          .replace(/(\d{3})(\d{2})(\d{2})(\d{0,2})/, "$1 $2 $3 $4")
          .trim();

      case "+1":
        return digits.replace(/(\d{3})(\d{3})(\d{0,4})/, "$1 $2 $3").trim();

      default:
        return digits;
    }
  };

  const phonePlaceholder = phonePlaceholders[countryCode] || "712 345 678";
  const direction = lang === "ro" ? "Spune-mi povestea proiectului" : "Tell me about your project";
  const packageDetails = chosenPackage ? packageInfo[chosenPackage] : selectedPackageInfo;
  const [resetCount, setResetCount] = useState(0);

  return (
    <div className={`${shell.page} ${styles.page}`} data-story-home data-story-view="contact" data-lang={lang} id="top">
      <a className={shell.skip} href="#content">{lang === "ro" ? "Sari la conținut" : "Skip to content"}</a>
      <StoryHeader lang={lang} section="contact" />
      <main id="content" className={styles.main}>
        <section className={styles.hero} aria-labelledby="contact-title">
          <div className={styles.heroBody}>
            <p className={shell.eyebrow}><span />{t.badge} / FlowCraft Studio</p>
            <h1 id="contact-title">{t.title}</h1>
            <p>{t.subtitle}</p>
          </div>
          <div className={styles.status} aria-label={t.liveStatus}>
            <p><span aria-hidden="true" />{t.liveStatus}</p>
            <p>{t.replyTime}</p>
          </div>
        </section>

        <div className={styles.circuit} aria-hidden="true">
          <svg data-motion-trace viewBox="0 0 640 44" preserveAspectRatio="none" fill="none">
            <path data-motion-ink pathLength="1" d="M1 43H114L160 13H366L397 1H639M1 36H104L151 6H303" stroke="currentColor" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>

        <div className={styles.grid}>
          <div className={styles.formColumn}>
            {selectedPackageInfo && (
              <section className={styles.package} aria-labelledby="package-title">
                <h2 className={shell.eyebrow} id="package-title"><span />{lang === "ro" ? "Pachet selectat" : "Selected package"}</h2>
                <div className={styles.packageOptions}>
                  {(["start", "growth", "custom"] as const).map((pack) => (
                    <button
                      key={pack}
                      type="button"
                      aria-pressed={chosenPackage === pack}
                      onClick={() => setChosenPackage(pack)}
                    >
                      {packageInfo[pack].label}
                    </button>
                  ))}
                </div>
                {packageDetails && <p className={styles.packageDescription}>{packageDetails[lang]}</p>}
              </section>
            )}

            <form className={styles.form} aria-labelledby="form-title"
              onSubmit={async (e) => {
                e.preventDefault();

                setLoading(true);
                setStatus("idle");
                setServiceError("");

                const form = e.currentTarget;
                const formData = new FormData(form);
                const data = Object.fromEntries(formData.entries());

                const digitsOnly = phoneNumber.replace(/\D/g, "");

                if (digitsOnly.length !== maxPhoneLength) {
                  setPhoneError(t.phoneError);
                  setLoading(false);
                  return;
                }

                if (!selectedPackageInfo && !service) {
                  setServiceError(t.serviceError);
                  setLoading(false);
                  return;
                }

                data.phone = `${countryCode} ${phoneNumber}`;
                data.countryCode = countryCode;
                data.leadSource = leadSource;

                try {
                  const res = await fetch("/api/contact", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify(data),
                  });

                  if (res.ok) {
                    setStatus("success");
                    form.reset();
                    setService("");
                    setPhoneNumber("");
                    setCountryCode("+40");
                    setResetCount((count) => count + 1);

                    form.scrollIntoView({
                      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
                      block: "start",
                    });

                    setTimeout(() => setStatus("idle"), 4000);
                  } else {
                    setStatus("error");
                    setTimeout(() => setStatus("idle"), 4000);
                  }
                } catch {
                  setStatus("error");
                  setTimeout(() => setStatus("idle"), 4000);
                }

                setLoading(false);
              }}
            >
              <div className={styles.routeHead}>
                <span aria-hidden="true">01</span>
                <h2 id="form-title">{direction}</h2>
              </div>

              <div className={styles.fields}>
                <label className={styles.field}>
                  <span>{t.name}</span>
                  <input name="name" type="text" required autoComplete="name" placeholder={t.name} />
                </label>

                <label className={styles.field}>
                  <span>{t.email}</span>
                  <input name="email" type="email" required autoComplete="email" placeholder={t.email} />
                </label>
              </div>

              <label className={styles.field}>
                <span>{t.business}</span>
                <input name="business" type="text" required placeholder={t.business} />
              </label>

              <div className={styles.field}>
                <label htmlFor="contact-phone">{t.phone}</label>
                <div className={styles.phone}>
                  <CountryCodeSelect
                    lang={lang}
                    value={countryCode}
                    onChange={(code) => {
                      setCountryCode(code);
                      setPhoneNumber("");
                      setPhoneError("");
                    }}
                  />
                  <input
                    id="contact-phone"
                    name="phoneNumber"
                    type="tel"
                    inputMode="numeric"
                    required
                    autoComplete="tel-national"
                    aria-invalid={Boolean(phoneError)}
                    aria-describedby={phoneError ? "contact-phone-error" : undefined}
                    value={phoneNumber}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, "").slice(0, maxPhoneLength);
                      setPhoneNumber(formatPhoneNumber(digits));
                      setPhoneError("");
                    }}
                    placeholder={phonePlaceholder}
                  />
                </div>
                {phoneError && <p className={styles.error} id="contact-phone-error" role="alert">{phoneError}</p>}
              </div>

              {!selectedPackageInfo && (
                <div className={styles.field}>
                  <p>{lang === "ro" ? "Ce ai nevoie?" : "What do you need?"}</p>
                  <div className={styles.service}>
                    <CustomSelect
                      key={resetCount}
                      lang={lang}
                      onChange={(value) => {
                        setService(value);
                        setServiceError("");
                      }}
                    />
                    {serviceError && <p className={styles.error} role="alert">{serviceError}</p>}
                  </div>
                </div>
              )}

              <input type="hidden" name="service" value={service} />
              <input type="hidden" name="selectedPackage" value={chosenPackage} />
              <input type="hidden" name="leadSource" value={leadSource} />
              <input type="hidden" name="countryCode" value={countryCode} />
              <input type="hidden" name="phone" value={`${countryCode} ${phoneNumber}`} />
              <label className={styles.field}>
                <span>{t.message}</span>
                <textarea name="message" required placeholder={t.message} rows={6} />
              </label>

              {status === "success" && <p className={styles.success} role="status">{t.success}</p>}
              {status === "error" && <p className={styles.error} role="alert">{t.error}</p>}

              <button type="submit" disabled={loading} className={`${shell.button} ${styles.submit}`}>
                <span>{loading ? t.loading : t.button}</span><StudioArrow />
              </button>
            </form>
          </div>

          <aside className={styles.aside} aria-label={lang === "ro" ? "Alte căi de contact" : "Other ways to get in touch"}>
            <section className={styles.direct} aria-labelledby="direct-heading">
              <p className={shell.eyebrow}><span />{lang === "ro" ? "Contact direct" : "Direct contact"}</p>
              <h2 id="direct-heading">{lang === "ro" ? "Preferi să vorbim direct?" : "Prefer to talk directly?"}</h2>
              <p>{lang === "ro" ? "Poți folosi formularul sau mă poți contacta prin email ori telefon." : "You can use the form or contact me directly by email or phone."}</p>
              <dl className={styles.links}>
                <div><dt>Email</dt><dd><a href="mailto:raulflorinrauta@gmail.com">raulflorinrauta@gmail.com</a></dd></div>
                <div><dt>{t.phone}</dt><dd><a href="tel:+40743419106">+40 743 419 106</a></dd></div>
              </dl>
            </section>
            <section className={styles.next} aria-labelledby="next-heading">
              <div className={styles.routeHead}>
                <span aria-hidden="true">02</span>
                <h2 id="next-heading">{t.sideTitle}</h2>
              </div>
              <ol>
                {t.steps.map((step, index) => (
                  <li key={step}><span aria-hidden="true">0{index + 1}</span><p>{step}</p></li>
                ))}
              </ol>
            </section>
          </aside>
        </div>
      </main>
      <StoryFooter lang={lang} />
    </div>
  );
}
