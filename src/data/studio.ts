// InkDusk studio pages (/inkdusk). Text lives in `src/i18n/{en,pt}.ts` under
// `studio`. Anything left empty here stays hidden on the page, so a link only
// shows up once it really exists.
//
// To add a game: add an entry to `games`, its text under `studio.games` in both
// languages, and a page in src/app/inkdusk/<slug>/.

export type GameId = "sanCorvo" | "colorRain";

export interface Game {
  id: GameId;
  slug: string;
  name: string;
  // The name in the game's own lettering, one entry per line.
  title: string[];
  // Wide art for the top of the studio page, with the subject on the right.
  hero: string;
  // Art for the tile in the games list.
  cover: string;
}

export const pressEmail = "inkduskstudio@gmail.com";

export const socials = [
  { name: "itch.io", url: "https://inkduskstudio.itch.io" },
  { name: "YouTube", url: "https://www.youtube.com/@InkDuskStudio" },
  { name: "Instagram", url: "https://www.instagram.com/inkduskstudio/" },
  { name: "TikTok", url: "https://www.tiktok.com/@inkduskstudio" },
  { name: "Threads", url: "https://www.threads.com/@inkduskstudio" },
  { name: "X", url: "https://x.com/InkDuskStudio" },
];

export const pressKit = {
  url: "/inkdusk/InkDusk-press-kit.zip",
  size: "4 MB",
};

export const sanCorvo = {
  id: "sanCorvo" as const,
  slug: "the-crows-of-san-corvo",
  name: "The Crows of San Corvo",
  title: ["The Crows", "of San Corvo"],
  hero: "/inkdusk/mercer-street.webp",
  cover: "/inkdusk/san-corvo-cover.webp",
  // YouTube video id, e.g. "dQw4w9WgXcQ".
  trailerYoutubeId: "4IDp4QcWO_I",
  demoUrl: "",
  storeUrl: "",
  // Gameplay screenshots, 1920x1080, saved in public/inkdusk/.
  screenshots: [
    {
      src: "/inkdusk/game-train.webp",
      act: "nightline",
      alt: {
        en: "Frank fires a machine gun from the roof of a moving train, rain and lit windows behind him.",
        pt: "O Frank dispara uma metralhadora no tejadilho de um comboio em andamento, com chuva e janelas acesas por trás.",
      },
    },
    {
      src: "/inkdusk/game-velvet.webp",
      act: "velvet",
      alt: {
        en: "Frank runs with his gun raised across a packed dance floor while the band plays.",
        pt: "O Frank atravessa de arma erguida uma pista de dança cheia, com a banda a tocar.",
      },
    },
    {
      src: "/inkdusk/game-docks.webp",
      act: "docks",
      alt: {
        en: "A shootout over the containers at the docks, in the rain.",
        pt: "Tiroteio por cima dos contentores das docas, à chuva.",
      },
    },
    {
      src: "/inkdusk/game-church.webp",
      act: "stcorvus",
      alt: {
        en: "Frank aims up at the Organist, who waits at the organ under the bells.",
        pt: "O Frank aponta para cima, para o Organista, que espera junto ao órgão, debaixo dos sinos.",
      },
    },
  ] as const,
};

export const colorRain = {
  id: "colorRain" as const,
  slug: "color-rain",
  name: "Color Rain",
  title: ["Colo", "Rain"],
  hero: "/inkdusk/color-rain-cry.webp",
  cover: "/inkdusk/color-rain-title.webp",
  itchUrl: "https://inkduskstudio.itch.io/color-rain",
  // Set to true once the game file is back on itch.io: the button and the
  // games list then say "download" again.
  downloadReady: false as boolean,
};

// Newest first. The first one opens the studio page.
export const games: Game[] = [sanCorvo, colorRain];

export type PanelId = "mercer" | "sal" | "velvet" | "nico" | "precinct";

// Cutscene art taken from The Crows of San Corvo.
export const panels: { id: PanelId; src: string }[] = [
  { id: "mercer", src: "/inkdusk/mercer-street.webp" },
  { id: "sal", src: "/inkdusk/big-sal.webp" },
  { id: "velvet", src: "/inkdusk/velvet-room.webp" },
  { id: "nico", src: "/inkdusk/nico.webp" },
  { id: "precinct", src: "/inkdusk/precinct.webp" },
];

export type ActId =
  | "docks"
  | "velvet"
  | "precinct"
  | "nightline"
  | "sanatorium"
  | "stcorvus"
  | "hill";

export const acts: { id: ActId; time: string }[] = [
  { id: "docks", time: "23:00" },
  { id: "velvet", time: "00:30" },
  { id: "precinct", time: "01:30" },
  { id: "nightline", time: "02:00" },
  { id: "sanatorium", time: "02:45" },
  { id: "stcorvus", time: "03:30" },
  { id: "hill", time: "04:30" },
];

// Characters. `ratio` is the height next to Frank (1), so everyone keeps the
// size they have in the game.
export interface Figure<Id extends string> {
  id: Id;
  width: number;
  height: number;
  ratio: number;
}

export const cast: Figure<"frank" | "lena" | "mickey" | "gus">[] = [
  { id: "frank", width: 220, height: 564, ratio: 1 },
  { id: "lena", width: 513, height: 845, ratio: 1.03 },
  // Cut at the waist: he stands behind the counter.
  { id: "mickey", width: 259, height: 429, ratio: 0.76 },
  { id: "gus", width: 271, height: 543, ratio: 0.96 },
];

export const bosses: Figure<
  "sal" | "nico" | "brody" | "conductor" | "nurse" | "organist" | "don"
>[] = [
  { id: "sal", width: 400, height: 815, ratio: 1.37 },
  { id: "nico", width: 320, height: 665, ratio: 1.18 },
  { id: "brody", width: 175, height: 510, ratio: 1.52 },
  { id: "conductor", width: 260, height: 329, ratio: 1.01 },
  { id: "nurse", width: 200, height: 620, ratio: 1.24 },
  { id: "organist", width: 461, height: 671, ratio: 1.34 },
  { id: "don", width: 139, height: 344, ratio: 1.05 },
];

export const places = [
  { id: "belfry", src: "/inkdusk/belfry.webp", width: 1700, height: 697 },
  { id: "cells", src: "/inkdusk/cells.webp", width: 1700, height: 517 },
  { id: "train", src: "/inkdusk/night-line.webp", width: 1737, height: 540 },
] as const;

export const tracks = [
  { id: "docks", src: "/inkdusk/music-docks.mp3", length: "2:08" },
  { id: "nightline", src: "/inkdusk/music-night-line.mp3", length: "1:27" },
  { id: "sanatorium", src: "/inkdusk/music-sanatorium.mp3", length: "2:02" },
] as const;
