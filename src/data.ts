// All copy and content for the homepage. Placeholder details (address, phone,
// reviews) are marked so they can be swapped for the real bakery's.

export const brand = {
  name: "Le Fournil de Quentin",
  since: 1962,
  city: "Lyon",
  // PLACEHOLDER: replace with the real address and phone number
  address: ["14 rue des Tanneurs", "69001 Lyon"],
  phone: "04 00 00 00 00",
  phoneHref: "tel:+33400000000",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=boulangerie+Lyon+1er",
  instagram: "https://www.instagram.com/",
}

// PLACEHOLDER: sample quotes, shown with a "sample" note on the page.
// Replace with real customer reviews (with permission), then set
// reviewsAreSamples to false.
export const reviewsAreSamples = false
export const reviews: { quote: string; name: string; area: string }[] = [
  { quote: "La meilleure tradition du quartier : une croûte qui craque, une mie qui sent la noisette.", name: "Claire", area: "Croix-Rousse" },
  { quote: "Je fais un détour chaque dimanche pour la tarte au citron. Acidulée juste comme il faut.", name: "Mehdi", area: "Presqu’île" },
  { quote: "Le croissant parfait : feuilleté, beurré, jamais gras.", name: "Hélène", area: "Vieux Lyon" },
  { quote: "Une équipe adorable qui connaît le prénom de mes enfants.", name: "Thomas", area: "Terreaux" },
  { quote: "La miche au levain tient toute la semaine. On ne l’achète plus ailleurs.", name: "Sophie", area: "Brotteaux" },
  { quote: "L’opéra du samedi est devenu une tradition familiale.", name: "Julien", area: "Ainay" },
]

// PLACEHOLDER: confirm these figures with the baker.
export const stats = [
  { value: 48, suffix: " h", label: "de fermentation lente pour nos pains au levain" },
  { value: 3, suffix: " h", label: "du matin, l’heure du premier enfournement" },
  { value: 80, suffix: " km", label: "au plus loin, le moulin qui nous livre la farine" },
]

export const nav = [
  { label: "Nos pains", href: "#pains" },
  { label: "Savoir-faire", href: "#savoir-faire" },
  ...(reviews.length ? [{ label: "Avis", href: "#avis" }] : []),
  { label: "Nous trouver", href: "#visite" },
]

export const images = {
  hero: "bread-hero",
  breadInfo: "bread-info",
  shop: "1568254183919-78a4f43a2877",
}

export const products = [
  {
    id: "tradition",
    name: "Baguette Tradition",
    description: "Croûte caramélisée, mie alvéolée, 24 h de pointage au froid.",
    price: "1,30 €",
    image: "1568471173242-461f0a730452",
  },
  {
    id: "croissant",
    name: "Croissant pur beurre",
    description: "Vingt-sept feuilletages et un beurre AOP Charentes-Poitou.",
    price: "1,40 €",
    image: "1530610476181-d83430b64dcd",
  },
  {
    id: "pain-au-chocolat",
    name: "Pain au chocolat",
    description: "Deux barres de chocolat noir 64 %, comme il se doit.",
    price: "1,60 €",
    image: "1483695028939-5bb13f8648b0",
  },
  {
    id: "miche",
    name: "Miche au levain",
    description: "Blé et seigle de meule. Elle se garde une semaine entière.",
    price: "4,90 € les 500 g",
    image: "1586444248902-2f64eddc13df",
  },
  {
    id: "tarte-citron",
    name: "Tarte citron meringuée",
    description: "Citrons de Menton, meringue italienne flambée minute.",
    price: "4,80 €",
    image: "1519915028121-7d3463d20b13",
  },
  {
    id: "opera",
    name: "Opéra",
    description: "Biscuit Joconde, crème au café, ganache et glaçage miroir.",
    price: "5,20 €",
    image: "1571115177098-24ec42ed204d",
  },
]

export const steps = [
  {
    title: "Le levain",
    text: "Notre levain chef est nourri deux fois par jour depuis 1962. Il donne au pain son acidité douce, sa mie crémeuse et sa longue conservation.",
    image: "1549931319-a545dcf3bc73",
  },
  {
    title: "Le pétrissage",
    text: "Pétrissage lent, hydratation à 78 %, puis façonnage à la main, pâton par pâton. Aucune machine ne sait sentir une pâte.",
    image: "1517686469429-8bdb88b9f907",
  },
  {
    title: "La cuisson",
    text: "Four à sole en pierre, coup de buée, vingt-cinq minutes. En refroidissant, la croûte se met à chanter.",
    image: "1509440159596-0249088772ff",
  },
  {
    title: "Le comptoir",
    text: "À 6 h 30, les premières baguettes rejoignent la vitrine, encore tièdes. Le quartier se réveille avec nous.",
    image: "1517433670267-08bbd4be890f",
  },
]

// day: 0 = dimanche … 6 = samedi; times in minutes since midnight
export const hours = [
  { label: "Lundi", days: [1], open: null as null | [number, number] },
  { label: "Mardi au vendredi", days: [2, 3, 4, 5], open: [6 * 60 + 30, 19 * 60 + 30] as [number, number] },
  { label: "Samedi", days: [6], open: [7 * 60, 19 * 60 + 30] as [number, number] },
  { label: "Dimanche", days: [0], open: [7 * 60, 13 * 60 + 30] as [number, number] },
]

export const fmtTime = (m: number) =>
  `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, "0") : ""}`

export function openStatus(now = new Date()) {
  const row = hours.find((h) => h.days.includes(now.getDay()))
  if (!row?.open) return { open: false, text: "Fermé aujourd’hui" }
  const m = now.getHours() * 60 + now.getMinutes()
  const [o, c] = row.open
  if (m < o) return { open: false, text: `Ouvre à ${fmtTime(o)}` }
  if (m >= c) return { open: false, text: "Fermé ce soir" }
  return { open: true, text: `Ouvert jusqu’à ${fmtTime(c)}` }
}
