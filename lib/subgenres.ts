export type Subgenre = {
  // the subgenre's name. shown on the card and also used as the genre tag when asking Hardcover for books.
  name: string;
  image: string;
};

// the fantasy subgenres used for browsing, each with the rose image shown on its card.
export const subgenres: Subgenre[] = [
  {
    name: "Romantasy",
    image: "/images/subgenres/romantasy.webp",
  },
  {
    name: "Dark Fantasy",
    image: "/images/subgenres/dark-fantasy.webp",
  },
  {
    name: "Epic Fantasy",
    image: "/images/subgenres/epic-fantasy.webp",
  },
  {
    name: "Urban Fantasy",
    image: "/images/subgenres/urban-fantasy.webp",
  },
];
