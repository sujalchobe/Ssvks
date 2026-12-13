/**
 * The Atelier Editions — full-bleed seamless hybrid miniatures.
 * Source reproductions: Cleveland Museum of Art Open Access (CC0).
 * Digital halftone screens, constellations, dispatch streams and colour harmonization
 * are original studio adaptations registered 1:1 with the source details.
 */
export type FolioId = "web" | "apps" | "ai" | "automation";

export type Folio = {
  id: FolioId;
  roman: string;
  title: string;
  service: string;
  slug: string;
  note: string;
  transformation: string;
  medium: string;
  sourceTitle: string;
  sourceDate: string;
  museum: string;
  accession: string;
  sourceUrl: string;
  art: string;
  original: string;
  alt: string;
  originalAlt: string;
  paper: string;
  focus: string;
};

export const folios: readonly Folio[] = [
  {
    id: "web",
    roman: "I",
    title: "The Webmaker",
    service: "Custom web engineering",
    slug: "web-development",
    transformation: "An heirloom frame becomes a live halftone display.",
    note: "Nur Jahan already holds an ebony-and-gold frame in both hands against a velvety emerald ground. Only the inner glass gives way to a black-and-ivory halftone screen carrying our SS mark—leaving her painted fingers, bangles and outer bezel untouched.",
    medium: "Opaque watercolour × halftone display",
    sourceTitle: "Nur Jahan holding a portrait of Emperor Jahangir",
    sourceDate: "c. 1627",
    museum: "The Cleveland Museum of Art",
    accession: "2013.325",
    sourceUrl: "https://www.clevelandart.org/art/2013.325",
    art: "/art/folios/web-edition.webp",
    original: "/art/folios/web-source.webp",
    alt: "Mughal court portrait of Nur Jahan holding a gold-bezelled black-and-ivory halftone display with the SS mark against a deep emerald ground.",
    originalAlt: "Registered full-bleed detail of Nur Jahan holding a portrait of Emperor Jahangir, c. 1627.",
    paper: "#274d4c",
    focus: "19% 74%",
  },
  {
    id: "apps",
    roman: "II",
    title: "The Messenger",
    service: "Flutter mobile apps",
    slug: "flutter-app-development",
    transformation: "A court letter becomes a pocket screen.",
    note: "Seated on a crimson floral dais beneath weeping willows, Raja Dilip Singh already holds a slim tilted letter right before his gaze. Mapped along its exact perspective edges, the paper transforms into a crisp halftone smartphone while his hand remains untouched.",
    medium: "Watercolour and gold × halftone handset",
    sourceTitle: "Raja Dilip Singh of Guler on a dais",
    sourceDate: "c. 1707",
    museum: "The Cleveland Museum of Art",
    accession: "1960.49",
    sourceUrl: "https://www.clevelandart.org/art/1960.49",
    art: "/art/folios/apps-edition.webp",
    original: "/art/folios/apps-source.webp",
    alt: "Pahari miniature of Raja Dilip Singh seated on a terrace dais holding a black-and-ivory halftone smartphone, fine digital dust rising into the foliage.",
    originalAlt: "Registered full-bleed detail of Raja Dilip Singh of Guler on a dais, c. 1707, holding a manuscript letter.",
    paper: "#5c6a4a",
    focus: "64% 61%",
  },
  {
    id: "ai",
    roman: "III",
    title: "The Night Pavilion",
    service: "AI & LLM systems",
    slug: "ai-development",
    transformation: "Candlelit arches awaken with a neural constellation.",
    note: "Inside an eighteenth-century moonlit palace terrace, the dark recessed arches and open night courtyard quietly carry shimmering halftone clusters and a fine vector graph—echoing multi-model AI reasoning working silently behind a human interface.",
    medium: "Opaque watercolour × neural halftone lattice",
    sourceTitle: "A Princess on a Terrace with Attendants at Night",
    sourceDate: "c. 1760",
    museum: "The Cleveland Museum of Art",
    accession: "2013.341.a",
    sourceUrl: "https://www.clevelandart.org/art/2013.341.a",
    art: "/art/folios/ai-edition.webp",
    original: "/art/folios/ai-source.webp",
    alt: "Mughal night-terrace miniature illuminated with luminous halftone dot clusters inside the dark palace arches and a neural constellation in the night sky.",
    originalAlt: "Registered full-bleed detail of A Princess on a Terrace with Attendants at Night, c. 1760.",
    paper: "#253e42",
    focus: "88% 36%",
  },
  {
    id: "automation",
    roman: "IV",
    title: "The Dispatch",
    service: "Business automation",
    slug: "business-automation",
    transformation: "A royal dispatch travels automatically across the court.",
    note: "Under a deep Deccan emerald-teal sky, the seated ruler raises a crisp written order toward visiting nobles. The held paper becomes a dark halftone terminal, sending a graceful arc of luminous pixels directly across the terrace—workflows running without follow-up calls.",
    medium: "Deccan watercolour × automated pixel stream",
    sourceTitle: "A Ruler Presents a Document to Visiting Nobles",
    sourceDate: "c. 1700–1720",
    museum: "The Cleveland Museum of Art",
    accession: "1996.296",
    sourceUrl: "https://www.clevelandart.org/art/1996.296",
    art: "/art/folios/automation-edition.webp",
    original: "/art/folios/automation-source.webp",
    alt: "Deccan court painting under a deep emerald-teal sky where a seated ruler raises a halftone terminal, sending an arc of luminous pixel dust toward visiting nobles.",
    originalAlt: "Registered full-bleed detail of A Ruler Presents a Document to Visiting Nobles, Deccan, c. 1700–1720.",
    paper: "#2d5f5b",
    focus: "37% 48%",
  },
];

export function folioFor(slug: string): Folio {
  const result = folios.find((f) => f.slug === slug);
  if (!result) throw new Error(`No illustration commissioned for ${slug}`);
  return result;
}

export const folioCredit = (f: Folio) => `Studio hybrid after “${f.sourceTitle}”, ${f.sourceDate}. ${f.museum}, ${f.accession} (CC0).`;
