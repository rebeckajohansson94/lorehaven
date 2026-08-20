export type Trope = {
  label: string;
  keywords: string[];
};

export const tropeKeywords: Trope[] = [
  { label: "Fae", keywords: ["fae", "faerie"] },
  { label: "Dragons", keywords: ["dragon"] },
  {
    label: "War",
    keywords: ["war", "battle", "army", "invasion", "rebellion"],
  },
  { label: "Vampires", keywords: ["vampire"] },
  {
    label: "Magic",
    keywords: ["magic", "magical", "sorcery", "spell", "alchemy"],
  },
  {
    label: "Royalty / Court",
    keywords: [
      "princess",
      "prince",
      "king",
      "queen",
      "court",
      "throne",
      "royal",
    ],
  },
  { label: "Quest", keywords: ["quest", "journey", "chosen one", "adventure"] },
  { label: "Assassins", keywords: ["assassin"] },
  {
    label: "Prophecy",
    keywords: ["prophecy", "prophecies", "prophesied", "destined"],
  },
  { label: "Werewolves", keywords: ["werewolf", "shifter"] },
  { label: "Witches", keywords: ["witch"] },
  { label: "Romance", keywords: ["romance", "romantic", "love interest"] },
  { label: "Trials", keywords: ["trial", "competition", "contest"] },
  { label: "Academy", keywords: ["academy", "school of magic"] },
  {
    label: "Political Intrigue",
    keywords: ["politic", "alliance", "diplomacy", "conspiracy"],
  },
];
