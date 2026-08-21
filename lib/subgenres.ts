export type Subgenre = {
  label: string;
  searchTerms: string[];
  keywords: string[];
};

// defines the fantasy subgenres used for browsing. searchTerms are sent to Hardcover to find possible books, while keywords are used afterwards to filter the results locally.
export const subgenres: Subgenre[] = [
  {
    label: "Romantasy",
    searchTerms: ["fantasy romance", "fae romance", "romantic fantasy"],
    keywords: [
      "romantasy",
      "fantasy romance",
      "romantic fantasy",
      "romance",
      "fae",
      "love",
    ],
  },
  {
    label: "Dark Fantasy",
    searchTerms: ["dark fantasy", "gothic fantasy", "dark romantasy"],
    keywords: [
      "dark fantasy",
      "dark romantasy",
      "gothic",
      "dark magic",
      "curse",
      "cursed",
      "demon",
      "blood magic",
      "dark",
      "captor",
      "villain",
      "monster",
      "cruel",
    ],
  },
  {
    label: "Epic Fantasy",
    searchTerms: [
      "high fantasy",
      "fantasy kingdom",
      "fantasy war",
      "fantasy saga",
    ],
    keywords: [
      "epic fantasy",
      "high fantasy",
      "kingdom",
      "war",
      "prophecy",
      "quest",
      "empire",
      "realm",
      "throne",
      "battle",
      "saga",
    ],
  },
  {
    label: "Adventure Fantasy",
    searchTerms: ["adventure fantasy", "fantasy quest"],
    keywords: ["adventure", "quest", "journey", "expedition", "warrior"],
  },
];
