/** Feiten uit /content.md. Geen stijl, geen layout. */

export const SITE = {
  name: "Janssen Voetbalschool",
  owner: "Jelte Janssen",
  url: "https://www.janssenvoetbalschool.nl",
  phone: "+31611250476",
  phoneDisplay: "+31 6 11250476",
  email: "jelte.janssen@ziggo.nl",
  kvk: "4218918",
  venue: "Sportpark Theo Lommen",
  street: "Schandeloseweg 1a",
  postalCode: "5941 CP",
  city: "Velden",
  municipality: "Venlo",
  region: "Limburg",
  latitude: 51.41547297,
  longitude: 6.16981933,
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Schandeloseweg%201a%2C%205941%20CP%20Velden",
  instagram: "https://www.instagram.com/janssenvoetbal/",
  tiktok: "https://www.tiktok.com/@janssenvoetbalsch",
  linkedin: "https://www.linkedin.com/in/jelte-janssen-168236321/",
  press: {
    outlet: "Omroep Venlo",
    title: "Jelte Janssen (19) heeft zijn eigen voetbalschool",
    url: "https://omroepvenlo.nl/nieuws/artikel/jelte-janssen-19-heeft-zijn-eigen-voetbalschool",
  },
} as const;

export const GROUPS = [
  { name: "Groep 1", time: "15:30 tot 16:30" },
  { name: "Groep 2", time: "16:45 tot 17:45" },
  { name: "Groep 3", time: "18:00 tot 19:00" },
] as const;

export const PACKAGES = [
  {
    id: "blok",
    name: "Techniektraining",
    lessons: "10 lessen",
    price: 150,
    unit: "voor 10 lessen",
    note: "Een volledig trainingsblok met persoonlijke aandacht, aandacht voor alle facetten en een evaluatie.",
    popular: true,
  },
  {
    id: "jaar",
    name: "Jaarpakket",
    lessons: "40 lessen",
    price: 500,
    unit: "voor 40 lessen",
    note: "Voor spelers die een heel seizoen structureel willen trainen. Sessies van 60 minuten en een persoonlijk plan.",
    popular: false,
  },
  {
    id: "twee",
    name: "2 op 1 training",
    lessons: "per les",
    price: 25,
    unit: "per les",
    note: "Eén trainer met twee kinderen. Meer aandacht, gericht op jouw doelen, flexibel in te plannen.",
    popular: false,
  },
] as const;

export const SESSION_STEPS = [
  "Korte warming up en balcontact",
  "Techniekblok met herhaling en correctie",
  "Toepassen onder druk, met tempo of in een duel",
  "Korte evaluatie: wat neem je mee naar de wedstrijd?",
] as const;

export const FAQ = [
  {
    q: "Voor welke leeftijden is het?",
    a: "Voor jeugdspelers die naast hun club extra willen werken aan techniek en zelfvertrouwen. Kinderen van 3 t/m 5 jaar doen mee met de Mini Voetbalschool, samen met een ouder.",
  },
  {
    q: "Waar trainen jullie?",
    a: "Op Sportpark Theo Lommen, Schandeloseweg 1a in Velden (gemeente Venlo), op kunstgras. Spelers komen uit heel Limburg.",
  },
  {
    q: "Is dit iets voor mij naast mijn club?",
    a: "Ja. Clubtraining blijft de basis: team, wedstrijden, samen spelen. Bij ons krijg je daar gerichte training in een klein groepje naast.",
  },
  {
    q: "Hoe lang duurt een training?",
    a: "Zestig minuten, in een klein groepje. Op werkdagen zijn er drie groepen, tussen 15:30 en 19:00 uur.",
  },
  {
    q: "Kan ik eerst een proefles doen?",
    a: "Ja. Je vraagt een proefles aan en we plannen samen een moment. Zo ervaar je de aanpak voordat je een pakket kiest.",
  },
  {
    q: "Wat kost het?",
    a: "Een blok van 10 lessen kost €150, het jaarpakket van 40 lessen €500 en een les 2 op 1 kost €25.",
  },
  {
    q: "Is het 1 op 1 of in een groep?",
    a: "In kleine groepjes met persoonlijke aandacht. Wil je nog meer aandacht, dan kan het ook 2 op 1: één trainer met twee kinderen.",
  },
  {
    q: "Wat is het verschil met clubtraining?",
    a: "Bij de club train je in een grote groep. Hier train je in een klein groepje, met een trainer die per speler meekijkt en bijstuurt.",
  },
  {
    q: "Wat is de Mini Voetbalschool?",
    a: "Een speels programma voor kinderen van 3 t/m 5 jaar, samen met een ouder, in de sportzaal. Plezier eerst, balgevoel en zelfvertrouwen opbouwen.",
  },
  {
    q: "Hoe meld ik mijn kind aan?",
    a: "Vraag een proefles aan via het formulier, bel of mail. We nemen zo snel mogelijk contact met je op.",
  },
] as const;
