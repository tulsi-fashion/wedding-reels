// Shared by the package cards and the "How many days" select, so choosing a
// card always matches an option in the form.
export const PACKAGE = {
  one: "1 day — Wedding Day",
  two: "2 days — Haldi/Sangeet + Wedding",
  three: "3+ days — Full Wedding",
} as const;

export const DAY_OPTIONS = [...Object.values(PACKAGE), "Not decided yet"];
