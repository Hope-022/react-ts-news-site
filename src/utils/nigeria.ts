export const NIGERIAN_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
  "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "Gombe", "Imo", "Jigawa",
  "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger",
  "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe",
  "Zamfara", "FCT",
];

const ALIASES: Record<string, string> = {
  abuja: "FCT",
  "federal capital territory": "FCT",
  "akwa-ibom": "Akwa Ibom",
  "cross-river": "Cross River",
};

export function normaliseState(raw: string | undefined): string {
  const cleaned = (raw ?? "").trim().toLowerCase().replace(/\s+state$/, "");
  if (!cleaned) return "";
  const alias = ALIASES[cleaned];
  if (alias) return alias;
  return NIGERIAN_STATES.find((state) => state.toLowerCase() === cleaned) ?? "";
}