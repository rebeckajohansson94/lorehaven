export type Subgenre = {
  // shown on the card, and used as the genre tag when asking Hardcover for books.
  name: string;
};

// the fantasy subgenres users can browse on the home page.
export const subgenres: Subgenre[] = [
  { name: "Romantasy" },
  { name: "Dark Fantasy" },
  { name: "Epic Fantasy" },
  { name: "Urban Fantasy" },
];
