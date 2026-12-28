export const preferenceChoices: Record<string, string[]> = {
  cattleTypes: ["Heifers", "Cows", "Bulls", "Steers"],
  cattleBreeds: ["Miniature Highland", "HighPark"],
  cattleChondro: ["Chondro positive", "Chondro negative", "Open to either"],
  cattleColors: ["Red", "Yellow / blonde", "White / cream", "Black", "Dun", "Silver", "Brindle", "HighPark markings", "Open to any color"],
  cattleHorns: ["Horned", "Polled", "Open to either"],
  sheepTypes: ["Ewes", "Wethers", "Rams"],
  sheepBreeds: ["Valais Blacknose", "Valley-Doll"],
  contactTiming: ["Contact me now", "Contact me as matching animals become available"],
  contactMethod: ["Text", "Phone call", "Email"],
};
export const preferenceLabels: Record<string, string> = {
  cattleTypes: "Cattle types", cattleBreeds: "Cattle breeds", cattleChondro: "Chondro preference",
  cattleColors: "Cattle colors", cattleHorns: "Horn / poll preference", sheepTypes: "Sheep types",
  sheepBreeds: "Sheep breeds", contactTiming: "When to contact", contactMethod: "Preferred contact method",
};
export const livestockTypes = ["Cattle", "Sheep", "Both"] as const;
export const preferredSexes = ["Heifer", "Bull", "Steer", "Ewe", "Ram", "Wether", "No preference"] as const;
export const purchaseTimeframes = ["As soon as available", "Spring 2027", "Within 6 months", "6–12 months", "More than a year", "Just exploring"] as const;
export const interestStatuses = ["New", "Contacted", "Matched", "Closed"] as const;
export type InterestStatus = typeof interestStatuses[number];
export type InterestInput = {
  id: string;
  name: string;
  email: string;
  phone: string;
  livestock: typeof livestockTypes[number];
  preferredSex: typeof preferredSexes[number];
  timeframe: typeof purchaseTimeframes[number];
  notes: string;
};

export function validateInterest(value: unknown): InterestInput | null {
  if (!value || typeof value !== "object") return null;
  const data = value as Record<string, unknown>;
  const limits = { id: 36, name: 120, email: 254, phone: 40, livestock: 10, preferredSex: 20, timeframe: 40, notes: 3000 };
  for (const [field, limit] of Object.entries(limits)) {
    if (typeof data[field] !== "string" || (data[field] as string).length > limit) return null;
  }
  const input = Object.fromEntries(Object.keys(limits).map((field) => [field, (data[field] as string).trim()])) as InterestInput;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.id)) return null;
  if (!input.name || (!input.email && !input.phone)) return null;
  if (input.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) return null;
  if (input.phone && (!/^[+0-9().\s-]+$/.test(input.phone) || input.phone.replace(/\D/g, "").length < 7 || input.phone.replace(/\D/g, "").length > 15)) return null;
  if (!livestockTypes.includes(input.livestock) || !preferredSexes.includes(input.preferredSex) || !purchaseTimeframes.includes(input.timeframe)) return null;
  const allowed = input.livestock === "Both" ? [...preferredSexes] : input.livestock === "Cattle" ? ["Heifer", "Bull", "Steer", "No preference"] : ["Ewe", "Ram", "Wether", "No preference"];
  if (!allowed.includes(input.preferredSex)) return null;
  const summary: string[] = [];
  for (const [field, choices] of Object.entries(preferenceChoices)) {
    const selected = data[field];
    if (selected === undefined) continue;
    if (!Array.isArray(selected) || selected.length > choices.length || selected.some((item) => typeof item !== "string" || !choices.includes(item))) return null;
    if (input.livestock === "Sheep" && field.startsWith("cattle") && selected.length) return null;
    if (input.livestock === "Cattle" && field.startsWith("sheep") && selected.length) return null;
    if (field === "contactTiming" && selected.length > 1) return null;
    if (field === "contactMethod" && (selected.includes("Text") || selected.includes("Phone call")) && !input.phone) return null;
    if (field === "contactMethod" && selected.includes("Email") && !input.email) return null;
    if (selected.length) summary.push(`${preferenceLabels[field]}: ${[...new Set(selected)].join(", ")}`);
  }
  if (summary.length) input.notes = [summary.join("\n"), input.notes].filter(Boolean).join("\n\n");
  return input.notes.length <= 3000 ? input : null;
}
