import { UtensilsCrossed, Wine, Pizza, Leaf, Coffee, CakeSlice } from "lucide-react";

export const contact = {
  phone: "513 402 850",
  phoneLabel: "513 402 850",
  phoneHref: "tel:+48513402850",
  email: "kontakt@malaitalia.pl",
  address: "ul. Mickiewicza 14, Gorlice",
  facebookHref: "https://www.facebook.com/MalaItalia",
  googleReviewsHref: "https://www.google.com/maps",
  directionsHref: "https://www.google.com/maps/dir/?api=1&destination=ul.+Mickiewicza+14,+Gorlice",
  mapsEmbedSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2581.5644781440785!2d21.157813!3d49.652132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x473c3f87053e1a0b%3A0xc3f87053e1a0b!2sMickiewicza%2014%2C%2038-300%20Gorlice!5e0!3m2!1spl!2spl!4v1700000000000!5m2!1spl!2spl"
};

export const openingHours = [
  { day: "Poniedziałek", hours: "12:00 – 21:00" },
  { day: "Wtorek", hours: "Zamknięte" },
  { day: "Środa", hours: "12:00 – 21:00" },
  { day: "Czwartek", hours: "12:00 – 21:00" },
  { day: "Piątek", hours: "12:00 – 22:00" },
  { day: "Sobota", hours: "12:00 – 22:00" },
  { day: "Niedziela", hours: "12:00 – 21:00" },
];

export const reviews = [
  {
    author: "Jakub Miazga",
    role: "Lokalny przewodnik",
    initial: "J",
    avatarColor: "#1B4332",
    rating: 5,
    date: "4 miesiące temu",
    text: "Lokal sam w sobie jakiś wykwintny nie jest, w środku mało miejsca, jednak byłem w Gorlicach przejazdem i chciałem zjeść coś smacznego, a nie się gościć. Wziąłem Bruschette i Pizze Diavole. Obie pozycje bardzo smaczne, nawet bym powiedział że lepsze niż w Restauracjach we Włoszech. Niska cena! Polecam",
    ownerReply: "Dziękujemy za miłe słowa 😘😘😘",
  },
  {
    author: "Dariusz Ch",
    role: "Lokalny przewodnik",
    initial: "D",
    avatarColor: "#2D6A4F",
    rating: 5,
    date: "8 miesięcy temu",
    text: "Bardzo przyjemnie i kameralnie, obsługa na wysokim poziomie bardzo życzliwa i miła. Zamówione pizzę okazały się bardzo pyszne, chrupiące z ciągnącym się serem. Risotto z prawdziwkami - petarda. Miła wizyta. Dzięki.",
    ownerReply: "Dziękujemy za miłą opinię i zapraszamy 😘",
  },
  {
    author: "Irena Kaczor",
    role: "Lokalny przewodnik",
    initial: "I",
    avatarColor: "#40916C",
    rating: 5,
    date: "10 miesięcy temu",
    text: "Mały lokal z super klimatem. Pyszne przystawki, zupy, dania główne i obłędne tiramisu. Porcje dość duże. Warto tu przyjść nie raz. Brawo szef kuchni.",
  },
  {
    author: "Kasia Nowak",
    role: "Gość",
    initial: "K",
    avatarColor: "#C72027",
    rating: 5,
    date: "2 miesiące temu",
    text: "Prawdziwie włoska pizza na cienkim cieście. Składniki wysokiej jakości, super obsługa.",
  },
];

export const trustBadges = [
  "Ręcznie wyrabiane ciasto",
  "Oryginalne włoskie sery",
  "Oryginalne włoskie receptury"
];

export const trustStats = [
  { label: "Opinii Google", value: "4.8", description: "Setki zadowolonych gości w Gorlicach docenia nasz autentyczny smak." },
  { label: "Ocena smaku", value: "100%", description: "Oryginalna receptura ciasta długo dojrzewającego i składniki prosto z Italii." },
  { label: "Klimat", value: "10/10", description: "Kameralne wnętrze, doskonałe wino i atmosfera, która pozwala zapomnieć o codzienności." }
];

export const whyChooseUs = [
  {
    title: "Sekret ciasta",
    description: "Nasze ciasto dojrzewa powoli, dzięki czemu jest lekkie, chrupiące i niezwykle aromatyczne."
  },
  {
    title: "Składniki z Włoch",
    description: "Nie szukamy zamienników. Prawdziwa mozzarella, prosciutto i oliwa przyjeżdżają prosto od włoskich dostawców."
  },
  {
    title: "Kameralna atmosfera",
    description: "Mała Italia to nie tylko jedzenie, to uśmiech, pasja i gościnność — po prostu La Dolce Vita w Gorlicach."
  },
  {
    title: "Mistrz kuchni",
    description: "Każde danie przygotowywane jest przez szefa z wieloletnim doświadczeniem w gotowaniu autentycznej kuchni włoskiej."
  }
];

export const navItems = [
  { label: "Menu", href: "#menu" },
  { label: "Opinie", href: "#opinie" },
  { label: "O nas", href: "#o-nas" },
  { label: "Galeria", href: "#galeria" },
  { label: "Kontakt", href: "#kontakt" },
];

export const menuCategories = [
  {
    name: "Antipasti",
    note: "Na rozbudzenie apetytu",
    icon: <UtensilsCrossed className="h-6 w-6" />,
    items: [
      { name: "Bruschetta al Pomodoro", spicy: false, description: "Opiekane pieczywo z czosnkiem, pomidorami, bazylią i oliwą z oliwek." },
      { name: "Carpaccio di Manzo", spicy: false, description: "Cienkie plastry wołowiny z rukolą, kaparami i parmezanem." },
      { name: "Focaccia al Rosmarino", spicy: false, description: "Włoski płaski chlebek z rozmarynem, solą morską i oliwą." }
    ]
  },
  {
    name: "Primi Piatti",
    note: "Świeże makarony",
    icon: <UtensilsCrossed className="h-6 w-6" />,
    items: [
      { name: "Tagliatelle al Ragù", spicy: false, description: "Ręcznie robione wstążki w klasycznym, powoli gotowanym sosie bolońskim." },
      { name: "Spaghetti Carbonara", spicy: false, description: "Autentyczna carbonara z guanciale, pecorino romano i świeżo mielonym pieprzem." },
      { name: "Penne all'Arrabbiata", spicy: true, description: "Pikantny sos pomidorowy z papryczką chili i czosnkiem." }
    ]
  },
  {
    name: "Pizza",
    note: "Z pieca, ciasto długo dojrzewające",
    icon: <Pizza className="h-6 w-6" />,
    items: [
      { name: "Margherita", spicy: false, description: "Sos z pomidorów San Marzano, mozzarella fior di latte, świeża bazylia." },
      { name: "Diavola", spicy: true, description: "Sos pomidorowy, mozzarella, pikantne włoskie salami spianata piccante." },
      { name: "Prosciutto e Funghi", spicy: false, description: "Sos pomidorowy, mozzarella, szynka cotto, świeże pieczarki." },
      { name: "Quattro Formaggi", spicy: false, description: "Biała pizza z mozzarellą, gorgonzolą, provolone i parmezanem." }
    ]
  },
  {
    name: "Secondi Piatti",
    note: "Dania główne",
    icon: <UtensilsCrossed className="h-6 w-6" />,
    items: [
      { name: "Risotto ai Funghi Porcini", spicy: false, description: "Kremowe risotto z prawdziwkami, białym winem i parmezanem." },
      { name: "Pollo alla Cacciatora", spicy: false, description: "Duszony kurczak z pomidorami, oliwkami, cebulą i rozmarynem." }
    ]
  },
  {
    name: "Insalate",
    note: "Świeże sałatki",
    icon: <Leaf className="h-6 w-6" />,
    items: [
      { name: "Insalata Caprese", spicy: false, description: "Pomidory z mozzarellą di bufala, świeżą bazylią i oryginalną włoską oliwą." },
      { name: "Insalata Mista", spicy: false, description: "Mieszanka świeżych sałat z pomidorkami cherry, ogórkiem i delikatnym winegretem." }
    ]
  },
  {
    name: "Dolci",
    note: "Włoskie desery",
    icon: <CakeSlice className="h-6 w-6" />,
    items: [
      { name: "Tiramisù", spicy: false, description: "Lekki krem mascarpone, biszkopty nasączone espresso i szczypta ciemnego kakao." },
      { name: "Panna Cotta", spicy: false, description: "Śmietankowy deser z musem malinowym." }
    ]
  },
  {
    name: "Bevande e Vini",
    note: "Napoje i wina",
    icon: <Wine className="h-6 w-6" />,
    items: [
      { name: "Wino Domowe", spicy: false, description: "Białe lub czerwone wino sprowadzane z Włoch. Zapytaj obsługę o szczep." },
      { name: "Espresso", spicy: false, description: "Klasyczne, intensywne włoskie espresso." },
      { name: "Limonata", spicy: false, description: "Domowa lemoniada z sycylijskich cytryn." }
    ]
  }
];
