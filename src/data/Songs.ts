export type Song = {
  title: string;
  artist: string;
  plays: number;
  related: string[];
};

export const songs: Song[] = [
  {
    title: "Ojitos Lindos",
    artist: "Bad Bunny ft. Bomba Estéreo",
    plays: 2100,
    related: [
      "Yonaguni",
      "Provenza",
    ],
  },
  {
    title: "Monastery",
    artist: "Ryan Castro ft. Feid",
    plays: 1900,
    related: [
      "Medallo",
      "Bichota",
    ],
  },
  {
    title: "Yonaguni",
    artist: "Bad Bunny",
    plays: 2500,
    related: [
      "Ojitos Lindos",
      "Provenza",
    ],
  },
  {
    title: "Medallo",
    artist: "Blessd ft. Justin Quiles & Lenny Tavárez",
    plays: 2200,
    related: [
      "Monastery",
      "Bichota",
    ],
  },
  {
    title: "Provenza",
    artist: "Karol G",
    plays: 2700,
    related: [
      "Ojitos Lindos",
      "Yonaguni",
      "Bichota",
    ],
  },
  {
    title: "Bichota",
    artist: "Karol G",
    plays: 2400,
    related: [
      "Provenza",
      "Monastery",
      "Medallo",
    ],
  },
  {
    title: "Es Epico",
    artist: "Canserbero",
    plays: 3200,
    related: [
      "Pensando en Ti",
      "Maquiavelico",
    ],
  },
  {
    title: "Pensando en Ti",
    artist: "Canserbero",
    plays: 2600,
    related: [
      "Es Epico",
      "Maquiavelico",
    ],
  },
  {
    title: "Maquiavelico",
    artist: "Canserbero",
    plays: 2300,
    related: [
      "Es Epico",
      "Pensando en Ti",
    ],
  },
];