export type StoryLanguage = "ro" | "en";

export const work = [
  {
    id: "arta", name: "Arta în Dar", url: "https://www.asociatiaartaindar.ro/",
    ro: { type: "Asociație culturală", line: "Arta îi aduce pe oameni împreună.", text: "Am făcut loc poveștilor, proiectelor și voluntarilor, ca oamenii să vadă ce se întâmplă în comunitate și cum pot lua parte.", alt: "Mâinile participanților la un atelier Arta în Dar, lucrând în jurul unei mese" },
    en: { type: "Cultural nonprofit", line: "Art brings people together.", text: "We gave stories, projects and volunteers a home, so people can see what’s happening in the community and how to get involved.", alt: "Participants working together around a table at an Arta în Dar workshop" },
  },
  {
    id: "zeph", name: "Zephira Events", url: "https://zephiraevents.ro/",
    ro: { type: "Locație de evenimente", line: "Să-ți poți imagina seara acolo.", text: "Spațiul, meniurile și atmosfera te ajută să-ți imaginezi evenimentul, iar cererea de disponibilitate îți dă un pas clar mai departe.", alt: "Sala Zephira Events pregătită pentru o recepție, în lumină caldă" },
    en: { type: "Event venue", line: "Picture your evening there.", text: "The space, menus and atmosphere help you picture your event. The availability enquiry gives you a clear next step.", alt: "The Zephira Events venue set for a reception in warm light" },
  },
  {
    id: "aha", name: "AHA Craft Beer", url: "https://ahacraftbeer.ro/",
    ro: { type: "Berărie și magazin online", line: "Mai întâi intri în lumea berăriei.", text: "Pădurea și lupii deschid povestea. De acolo descoperi berile și ajungi în magazin fără să ieși din lumea lor.", alt: "Potecă prin pădure în lumina aurie, din site-ul AHA Craft Beer" },
    en: { type: "Brewery and online shop", line: "Step into the brewery’s world first.", text: "A woodland and its wolves open the story. From there you discover the beers and reach the shop without leaving their world.", alt: "A golden woodland path from the AHA Craft Beer website" },
  },
] as const;

export const copy = {
  ro:{
    title:"Povestea ta. În mișcare.", description:"Construim site-uri pornind de la oamenii și munca din spatele lor.",
    projects:"Proiecte", approach:"Cum lucrăm", contact:"Hai să vorbim", skip:"Sari la conținut", nav:"Navigare principală",
    independent:"Studio web independent · România", first:"Povestea ta.", last:"În mișcare.",
    intro:"Transformăm ce e viu în munca ta într-un site pe care oamenii îl pot explora, înțelege și ține minte.",
    see:"Vezi ce am construit", thread:"Trei proiecte, un fir comun", illustration:"01–03 / Proiecte reale", lessons:["Arată oamenii înainte să explici organizația.", "Dă-i vizitatorului un pas clar când e pregătit.", "Fă ca drumul spre cumpărare să rămână parte din poveste."], principle:"Ce am luat mai departe", chapterLabel:"Firul proiectelor", routeLabel:"Urmărește firul", routeStages:["Oamenii", "Direcția", "Lumea", "Procesul", "Povestea ta"], nextStage:"Mai departe pe fir", stepsLink:"Vezi serviciile", people:"Oamenii", path:"Direcția", world:"Lumea",
    selected:"01 / Proiecte reale", workTitle:"Trei lumi.", workItalic:"Nicio rețetă.",
    workIntro:"O asociație, o sală de evenimente și o berărie. Niciuna nu avea nevoie să semene cu celelalte.", visit:"Vizitează site-ul",
    method:"02 / Cum lucrăm", methodTitle:"Înainte să desenăm,", methodItalic:"ascultăm.",
    steps:[["Aflăm ce contează","Vrem să înțelegem ce faci și ce ți-ai dori să priceapă cineva din prima."],["Găsim firul","Punem în ordine ce merită văzut, ce trebuie explicat și care e următorul pas."],["Îl aducem online","Construim, testăm și îți arătăm cum să folosești site-ul după lansare."]],
    final:"03 / Următoarea poveste", close:"Povestește-ne", closeItalic:"ce faci.", foot:"Design și dezvoltare web", top:"Sus",
  },
  en:{
    title:"Your story. In motion.", description:"We build websites around the people and work behind them.",
    projects:"Projects", approach:"How we work", contact:"Let’s talk", skip:"Skip to content", nav:"Main navigation",
    independent:"Independent web studio · Romania", first:"Your story.", last:"In motion.",
    intro:"We turn what makes your work feel alive into a website people can explore, understand and remember.",
    see:"See what we’ve built", thread:"Three projects, one shared thread", illustration:"01–03 / Real projects", lessons:["Show the people before you explain the organization.", "Give visitors a clear next step when they’re ready.", "Make the path to purchase part of the story."], principle:"What we took forward", chapterLabel:"Explore the featured projects", routeLabel:"Follow the thread", routeStages:["People", "Direction", "World", "Process", "Your story"], nextStage:"Next on the thread", stepsLink:"View services", people:"People", path:"Direction", world:"World",
    selected:"01 / Real projects", workTitle:"Three worlds.", workItalic:"No templates.",
    workIntro:"A nonprofit, an event venue and a brewery. None needed to look like the others.", visit:"Visit the site",
    method:"02 / How we work", methodTitle:"Before we design,", methodItalic:"we listen.",
    steps:[["Find what matters","We learn what you do and what you wish people understood about it straight away."],["Find the thread","We work out what people should see, what needs explaining and what comes next."],["Bring it online","We build and test your site, then show you how to use it after launch."]],
    final:"03 / The next story", close:"Tell us", closeItalic:"what you do.", foot:"Web design and development", top:"Back to top",
  }
};
