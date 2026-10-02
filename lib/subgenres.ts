export type Subgenre = {
  label: string;
  hardcoverGenre: string;
};

// defines the fantasy subgenres used for browsing and their matching Hardcover genre tags.
export const subgenres: Subgenre[] = [
  {
    label: "Romantasy",
    hardcoverGenre: "Romantasy",
  },
  {
    label: "Dark Fantasy",
    hardcoverGenre: "Dark Fantasy",
  },
  {
    label: "Epic Fantasy",
    hardcoverGenre: "Epic Fantasy",
  },
  {
    label: "Urban Fantasy",
    hardcoverGenre: "Urban Fantasy",
  },
];
