export type Subgenre = {
  label: string;
  hardcoverGenre: string;
  image: string;
};

// defines the fantasy subgenres used for browsing, their matching Hardcover genre tags and the rose image shown on each card.
export const subgenres: Subgenre[] = [
  {
    label: "Romantasy",
    hardcoverGenre: "Romantasy",
    image: "/images/subgenres/romantasy.webp",
  },
  {
    label: "Dark Fantasy",
    hardcoverGenre: "Dark Fantasy",
    image: "/images/subgenres/dark-fantasy.webp",
  },
  {
    label: "Epic Fantasy",
    hardcoverGenre: "Epic Fantasy",
    image: "/images/subgenres/epic-fantasy.webp",
  },
  {
    label: "Urban Fantasy",
    hardcoverGenre: "Urban Fantasy",
    image: "/images/subgenres/urban-fantasy.webp",
  },
];
