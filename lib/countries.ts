export interface Country {
  name: string;
  flag: string;
  color: string;
  hoverColor: string;
  description: string;
  labelCoordinates: [number, number];
  paypalUrl: string;
  idealUrl: string;
  giftNote: string;
}

export const countries: Country[] = [
  {
    name: "Japan",
    flag: "🇯🇵",
    color: "#F2D1D1",
    hoverColor: "#E8A0A0",
    description:
      "From the cherry blossoms of Kyoto to the bustling streets of Tokyo, we dream of exploring Japan together — tasting ramen at midnight stalls, wandering through ancient temples, and watching the sunrise from Mount Fuji.",
    labelCoordinates: [138, 36],
    paypalUrl: "https://paypal.me/example/japan",
    idealUrl: "https://ideal.example.com/japan",
    giftNote: "Your gift will help us experience the magic of Japan together 🌸",
  },
  {
    name: "New Zealand",
    flag: "🇳🇿",
    color: "#A8C5A0",
    hoverColor: "#8FB087",
    description:
      "The land of the long white cloud — from the dramatic fjords of Milford Sound to the adventure capital of Queenstown, we're dreaming of exploring New Zealand's stunning landscapes together.",
    labelCoordinates: [174, -41],
    paypalUrl: "https://paypal.me/example/newzealand",
    idealUrl: "https://ideal.example.com/newzealand",
    giftNote: "Your gift will bring us closer to island paradise 🌴",
  },
  {
    name: "Australia",
    flag: "🇦🇺",
    color: "#D4A574",
    hoverColor: "#C4955A",
    description:
      "The vast red outback, the shimmering Great Barrier Reef, and the vibrant cities of Sydney and Melbourne await. We're dreaming of road-tripping along the Great Ocean Road, cuddling koalas, and stargazing in the desert.",
    labelCoordinates: [134, -25],
    paypalUrl: "https://paypal.me/example/australia",
    idealUrl: "https://ideal.example.com/australia",
    giftNote: "Your gift will take us on an Australian adventure 🦘",
  },
];

export function getCountryByName(name: string): Country | undefined {
  return countries.find((c) => c.name === name);
}
