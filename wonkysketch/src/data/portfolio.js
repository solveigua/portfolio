// Alle bilder i mappen lastes inn automatisk.
// For å legge til et nytt verk: 
// legg bildet i images/portfolio/ og legg til én linje i *items* under.
const context = require.context(
  "../images/portfolio",
  false,
  /\.(jpe?g|png|webp)$/i
);

const images = Object.fromEntries(
  context.keys().map((key) => {
    const mod = context(key);
    return [key.replace("./", ""), mod.default ?? mod];
  })
);

// "alt" er valgfritt – uten den brukes "tittel, teknikk".
const items = [
  { file: "tyren.jpeg", title: "Tyren", technique: "Skulptur i bronse", year: 2024 },
  { file: "gresset_er.JPG", title: "Gresset er grønnere", technique: "Akvarellblyanter og broderi på lerret", year: 2025 },
  { file: "jeg_far_ikke.JPG", title: "Jeg får ikke helt tak på det", technique: "Akvarellblyanter på lerret", year: 2026 },
  { file: "vinklubb.JPG", title: "Vinklubb", technique: "Olje på lerret", year: 2025 },
  { file: "himmelslott.JPG", title: "Himmelslott", technique: "Akvarellblyanter på lerret", year: 2025 },
  { file: "lsd.JPG", title: "LSD baby", technique: "Akvarellblyanter på lerret", year: 2026 },
  { file: "w_d.jpeg", title: "Willem Dafoe", technique: "Tresnitt", year: 2024 },
  { file: "bang.jpeg", title: "Bang!", technique: "Tresnitt", year: 2024 },
  { file: "cowboy.jpeg", title: "Cowboy", technique: "Tresnitt", year: 2024 },
  { file: "her_er_livet.jpeg", title: "Her er livet jeg har lengtet etter", technique: "Akvarellblyanter og olje på lerret", year: 2024 },
  { file: "skynd_deg.jpeg", title: "Skynd deg mens du enda drømmer", technique: "Akvarellblyanter og olje på lerret", year: 2024 },
];

export const portfolio = items
  .map((item) => ({
    ...item,
    src: images[item.file],
    alt: item.alt ?? `${item.title}, ${item.technique.toLowerCase()}`,
  }))
  .filter((item) => {
    if (!item.src) console.warn(`Fant ikke bildet: ${item.file}`);
    return Boolean(item.src);
  });
