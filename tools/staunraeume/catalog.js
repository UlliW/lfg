// Fixed thematic areas. Their order here is also the order on the start page.
window.STAUNRAUM_THEMEN = [
  { id: "welt-natur", name: "Welt & Natur",
    description: "Universum, Leben, Verbundenheit",
    position: "0% 0%" },
  { id: "zusammenleben", name: "Zusammenleben",
    description: "Empathie, Gerechtigkeit, Demokratie",
    position: "100% 0%" },
  { id: "ich-leben", name: "Ich & mein Leben",
    description: "Identität, Glück, Freiheit, Zeit",
    position: "0% 100%" },
  { id: "zukunft-technik", name: "Zukunft & Technik",
    description: "Verantwortung, Fortschritt, Menschlichkeit",
    position: "100% 100%" }
];

/*
 * Staunräume: add a new journey here. Only entries marked "ready" are
 * displayed on the public homepage. Paths are relative to index.html.
 */
window.STAUNRAEUME = [
  {
    id: "kleiner-blauer-punkt",
    title: "Der kleine blaue Punkt",
    question: "Was macht etwas bedeutsam?",
    description: "Eine Reise vom vertrauten Alltag bis in die Weiten des Universums.",
    category: "Welt & Natur",
    duration: "2:20 Min.",
    discussion: "6 Denkimpulse",
    grades: "Klasse 5–Kursstufe",
    cover: "assets/blauer-punkt.png",
    coverSize: "200% 200%",
    coverPosition: "100% 100%",
    href: "reisen/kleiner-blauer-punkt/index.html",
    status: "ready"
  },
  {
    id: "lotterie-der-geburt",
    title: "Die Lotterie der Geburt",
    question: "Was wäre eine gerechte Welt?",
    description: "Ein Gedankenexperiment über Startbedingungen, Chancen und Gerechtigkeit.",
    category: "Zusammenleben",
    duration: "2:30 Min.",
    discussion: "6 Denkimpulse",
    grades: "Klasse 7–Kursstufe",
    cover: "reisen/lotterie-der-geburt/frames-a.png",
    coverSize: "200% 200%",
    coverPosition: "0% 0%",
    href: "reisen/lotterie-der-geburt/index.html",
    status: "ready"
  },
  {
    id: "die-vielen-leben-in-dir",
    title: "Die vielen Leben in dir",
    question: "Was für ein Mensch möchtest du einmal sein?",
    description: "Eine Reise vom Klassenzimmer in mögliche Zukünfte – und zurück zu dir selbst.",
    category: "Ich & mein Leben",
    duration: "2:20 Min.",
    discussion: "6 Denkimpulse",
    grades: "Klasse 5–Kursstufe",
    cover: "reisen/die-vielen-leben-in-dir/zukunft-a.png",
    coverSize: "200% 200%",
    coverPosition: "0% 0%",
    href: "reisen/die-vielen-leben-in-dir/index.html",
    status: "ready"
  },
  {
    id: "86400-sekunden",
    title: "86.400 Sekunden",
    question: "Was mache ich mit meiner Zeit?",
    category: "Ich & mein Leben",
    status: "draft"
  },
  {
    id: "brief-aus-der-zukunft",
    title: "Ein Brief aus der Zukunft",
    question: "Welche Verantwortung haben wir für die Menschen, die erst nach uns leben?",
    description: "Ein fiktiver Brief aus dem Jahr 2080 – über die Welt von morgen und die Entscheidungen von heute.",
    category: "Zukunft & Technik",
    duration: "2:22 Min.",
    discussion: "6 Denkimpulse",
    grades: "Klasse 5–Kursstufe",
    cover: "reisen/brief-aus-der-zukunft/brief-a.png",
    coverSize: "200% 200%",
    coverPosition: "0% 100%",
    href: "reisen/brief-aus-der-zukunft/index.html",
    status: "ready"
  },
  {
    id: "perfekte-maschine",
    title: "Die perfekte Maschine",
    question: "Was macht uns menschlich?",
    category: "Zukunft & Technik",
    status: "draft"
  }
];
