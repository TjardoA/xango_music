export const catalog = [
  {
    slug: "desert-groove",
    artist: "Various Artists",
    title: "Desert Groove",
    medium: "Vinyl",
    country: "Morocco",
    mainstyle: "World",
    style: "Gnawa / Jazz",
    price: "€24,00",
    cover: "/placeholder/cover1.svg",
    releaseYear: 2023,
    memoTitle: "Tracks",
    tracks: ["Dunes", "Midnight Caravan", "Oasis", "Sahara Pulse"],
    description:
      "Grooves uit Noord-Afrika met een moderne jazz-kern. Curated door Xango Music met premium persing.",
  },
  {
    slug: "midnight-caravan",
    artist: "Luna Quartet",
    title: "Midnight Caravan",
    medium: "CD",
    country: "Portugal",
    mainstyle: "Jazz",
    style: "Fado / Contemporary Jazz",
    price: "€16,50",
    cover: "/placeholder/cover2.svg",
    releaseYear: 2022,
    memoTitle: "Tracks",
    tracks: ["Lisbon Lights", "Tejo", "Caravan", "Saudade Groove"],
    description:
      "Jazz ontmoet fado met warme arrangementen en akoestische sfeer.",
  },
  {
    slug: "nomad-sun",
    artist: "Oran Collective",
    title: "Nomad Sun",
    medium: "Vinyl",
    country: "Algeria",
    mainstyle: "World",
    style: "Desert Blues",
    price: "€22,00",
    cover: "/placeholder/cover3.svg",
    releaseYear: 2021,
    memoTitle: "Tracks",
    tracks: ["Nomad Sun", "Horizon", "Route 10", "Circles"],
    description:
      "Desert blues met percussie en analoge synths; ideaal voor vinyl-luisteraars.",
  },
  {
    slug: "coastal-rhythms",
    artist: "Mar Azul Ensemble",
    title: "Coastal Rhythms",
    medium: "CD",
    country: "Brazil",
    mainstyle: "Latin",
    style: "Bossa / Jazz",
    price: "€17,50",
    cover: "/placeholder/cover2.svg",
    releaseYear: 2024,
    memoTitle: "Tracks",
    tracks: ["Praia", "Samba Breeze", "Luzes", "Noite Clara"],
    description:
      "Lichte bossa nova met hedendaagse jazz-arrangementen; zonnige luisterplaat.",
  },
  {
    slug: "northern-lights",
    artist: "Aurora Kollektief",
    title: "Northern Lights",
    medium: "Vinyl",
    country: "Norway",
    mainstyle: "Jazz",
    style: "Nordic Jazz / Folk",
    price: "€25,00",
    cover: "/placeholder/cover3.svg",
    releaseYear: 2023,
    memoTitle: "Tracks",
    tracks: ["Dusk", "Polar Wind", "Midsummer", "Harbor"],
    description:
      "Atmosferische nordic jazz met folk-invloeden en ruime soundscapes.",
  },
  {
    slug: "spice-market",
    artist: "Ananya Trio",
    title: "Spice Market",
    medium: "CD",
    country: "India",
    mainstyle: "World",
    style: "Raga / Fusion",
    price: "€18,00",
    cover: "/placeholder/cover1.svg",
    releaseYear: 2024,
    memoTitle: "Tracks",
    tracks: ["Cardamom", "Saffron Lines", "Monsoon", "Amber"],
    description:
      "Raga-geïnspireerde composities met moderne ritmes en warme productie.",
  },
  {
    slug: "urban-cumbia",
    artist: "La Línea",
    title: "Urban Cumbia",
    medium: "Vinyl",
    country: "Colombia",
    mainstyle: "Latin",
    style: "Cumbia / Electronica",
    price: "€23,50",
    cover: "/placeholder/cover2.svg",
    releaseYear: 2022,
    memoTitle: "Tracks",
    tracks: ["Calles", "Estéreo", "Barrio", "Lluvia"],
    description: "Dansbare cumbia met elektronische lagen en diepe percussie.",
  },
  {
    slug: "atlas-echoes",
    artist: "Imazighen Collective",
    title: "Atlas Echoes",
    medium: "CD",
    country: "Morocco",
    mainstyle: "World",
    style: "Amazigh / Acoustic",
    price: "€16,00",
    cover: "/placeholder/cover3.svg",
    releaseYear: 2021,
    memoTitle: "Tracks",
    tracks: ["Mountains", "Tifawin", "Caravan Song", "Echoes"],
    description:
      "Akoestische set met Amazigh-melodieën, percussie en lichte electronica.",
  },
  {
    slug: "city-samba",
    artist: "Rua Nova",
    title: "City Samba",
    medium: "Vinyl",
    country: "Brazil",
    mainstyle: "Latin",
    style: "Samba / Groove",
    price: "€24,50",
    cover: "/placeholder/cover1.svg",
    releaseYear: 2023,
    memoTitle: "Tracks",
    tracks: ["Rua Nova", "Noite Quente", "Linha Azul", "Praça"],
    description:
      "Strakke samba-grooves met blazers en moderne productie voor de dansvloer.",
  },
];

/**
 * @param {{ q?: string; medium?: string }} [params]
 */
export function filterCatalog({ q = "", medium } = {}) {
  const normalize = (/** @type {string | null | undefined} */ value) =>
    (value ?? "")
      .toString()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

  const query = q.trim();
  const mediumFilter = medium && medium.trim() ? normalize(medium) : "";
  const tokens = query ? normalize(query).split(/\s+/).filter(Boolean) : [];

  return catalog.filter((item) => {
    const haystack = normalize(
      [
        item.artist,
        item.title,
        item.mainstyle,
        item.style,
        item.country,
        item.description,
      ].join(" "),
    );
    const matchesQuery =
      tokens.length === 0 || tokens.every((token) => haystack.includes(token));
    const matchesMedium =
      !mediumFilter || normalize(item.medium) === mediumFilter;
    return matchesQuery && matchesMedium;
  });
}

/** @param {string} slug */
export function findCatalogItem(slug) {
  return catalog.find((item) => item.slug === slug);
}
